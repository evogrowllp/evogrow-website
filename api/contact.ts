import nodemailer from "nodemailer";
import type { IncomingMessage, ServerResponse } from "node:http";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RECEIVER = "evogrowllp@gmail.com";

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function validateContactPayload(
  raw: unknown
): { ok: true; data: ContactPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = raw as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (!name || name.length > 100) {
    return { ok: false, error: "Name is required and must be 100 characters or fewer." };
  }

  if (!email || email.length > 255 || !EMAIL_REGEX.test(email)) {
    return { ok: false, error: "A valid email address is required." };
  }

  if (message.length < 10 || message.length > 1000) {
    return { ok: false, error: "Message must be between 10 and 1000 characters." };
  }

  return { ok: true, data: { name, email, message } };
}

function sendJson(res: VercelResponse, statusCode: number, payload: unknown): void {
  if (typeof res.status === "function" && typeof res.json === "function") {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

async function parseBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === "string") {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Vercel Serverless Function that delivers contact form submissions over SMTP.
 */
export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === "OPTIONS") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    sendJson(res, 405, { error: "Method not allowed." });
    return;
  }

  const rawBody = await parseBody(req);
  const validation = validateContactPayload(rawBody);
  if ("error" in validation) {
    sendJson(res, 400, { error: validation.error });
    return;
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (!smtpUser || !smtpPass) {
    sendJson(res, 500, {
      error: "Email service is not configured. Please email evogrowllp@gmail.com directly.",
    });
    return;
  }

  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : smtpPort === 465;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER;

  const { name, email, message } = validation.data;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: `"EvoGrow Contact Form" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `New Project / Investor Inquiry from ${name}`,
      text: `New Inquiry from EvoGrow Website:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #111317; line-height: 1.6;">
          <h2 style="margin-bottom: 12px;">New Inquiry from EvoGrow Website</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p><strong>Message:</strong></p>
          <div style="padding: 12px; background: #f8faf9; border: 1px solid #e5e7eb; border-radius: 8px;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    sendJson(res, 200, { ok: true, message: "Your message has been sent." });
  } catch (error) {
    console.error("SMTP sendMail error:", error);
    sendJson(res, 500, {
      error: "Failed to send message via SMTP. Please email evogrowllp@gmail.com directly.",
    });
  }
}
