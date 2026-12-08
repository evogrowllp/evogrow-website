import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Contact from "@/pages/Contact";
import ScrollToTop from "@/components/ScrollToTop";
import { escapeHtml, validateContactPayload } from "../../api/contact";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ScrollToTop", () => {
  it("calls window.scrollTo(0, 0) on render", () => {
    const scrollToSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/"]}>
        <ScrollToTop />
      </MemoryRouter>
    );
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
    scrollToSpy.mockRestore();
  });
});

describe("NotFound Page", () => {
  it("renders 404 title and navigation links without full page reload", () => {
    render(
      <BrowserRouter>
        <NotFound />
      </BrowserRouter>
    );
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Page Not Found")).toBeInTheDocument();
    const returnHomeLink = screen.getByRole("link", { name: /return home/i });
    expect(returnHomeLink).toBeInTheDocument();
    expect(returnHomeLink).toHaveAttribute("href", "/");
  });
});

describe("Contact Form Validation", () => {
  it("renders all form fields with accessible labels and IDs", () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/message/i);

    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(messageInput).toBeInTheDocument();
  });

  it("displays evogrowllp@gmail.com and submits the form via /api/contact", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true, message: "Your message has been sent." }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    expect(screen.getByRole("link", { name: "evogrowllp@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:evogrowllp@gmail.com"
    );

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Alex Developer" } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "alex@example.com" } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "We would like to build a high-performance modern website." },
    });

    const submitBtn = screen.getByRole("button", { name: /send message/i });
    expect(submitBtn).toBeInTheDocument();
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Alex Developer",
          email: "alex@example.com",
          message: "We would like to build a high-performance modern website.",
        }),
      });
    });

    expect(
      await screen.findByText(/Message sent directly to evogrowllp@gmail\.com/i)
    ).toBeInTheDocument();
  });
});

describe("API Contact Validation & Escaping", () => {
  it("validates valid contact payload and rejects invalid ones", () => {
    expect(
      validateContactPayload({
        name: "Alex",
        email: "alex@example.com",
        message: "Hello, we need an ERP system.",
      })
    ).toEqual({
      ok: true,
      data: {
        name: "Alex",
        email: "alex@example.com",
        message: "Hello, we need an ERP system.",
      },
    });

    expect(validateContactPayload({ name: "", email: "bad", message: "hi" }).ok).toBe(false);
  });

  it("escapes HTML special characters", () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
    );
  });
});

