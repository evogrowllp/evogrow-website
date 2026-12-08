import { useState } from "react";
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      toast({ title: "Name is required", description: "Please enter your name.", variant: "destructive" });
      return;
    }

    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      toast({
        title: "Valid email required",
        description: "Please enter a valid email address (e.g. you@example.com).",
        variant: "destructive",
      });
      return;
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      toast({
        title: "Message too short",
        description: "Please write at least 10 characters so we understand your inquiry.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    setIsSent(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Unable to send your message right now.");
      }

      setForm({ name: "", email: "", message: "" });
      setIsSent(true);
      toast({
        title: "Message Sent!",
        description: "Your inquiry has been delivered to evogrowllp@gmail.com.",
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to send message. Please email evogrowllp@gmail.com directly.";
      toast({
        title: "Delivery failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#111317] py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-14">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a] mb-3">
            Contact
          </p>
          <h1 className="font-bold text-[40px] sm:text-[54px] leading-[1.08] tracking-[-0.03em] text-[#0f172a] mb-4">
            Let&apos;s build together.
          </h1>
          <p className="text-[#5d6270] text-[16px] max-w-lg">
            Apps, websites, ERP systems, media production, or investor inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-8 items-start">
          <div className="border border-[#e5e7eb] rounded-2xl p-6 sm:p-8 space-y-6 bg-[#f8faf9]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-[#e5e7eb] flex items-center justify-center shrink-0">
                <Mail className="text-[#16a34a]" size={17} />
              </div>
              <div>
                <p className="font-semibold text-[#111317] text-sm">Email</p>
                <a
                  href="mailto:evogrowllp@gmail.com"
                  className="text-[#5d6270] text-sm hover:text-[#16a34a] transition-colors"
                >
                  evogrowllp@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-[#e5e7eb] flex items-center justify-center shrink-0">
                <MapPin className="text-[#16a34a]" size={17} />
              </div>
              <div>
                <p className="font-semibold text-[#111317] text-sm">Location</p>
                <p className="text-[#5d6270] text-sm">Bengaluru, India · Remote Worldwide</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-[#e5e7eb] rounded-2xl p-6 sm:p-8 md:p-10 space-y-5 bg-white"
          >
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#111317] mb-2">
                Name <span className="text-[#16a34a]">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="w-full bg-[#f8faf9] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[#111317] text-sm placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#111317] mb-2">
                Email <span className="text-[#16a34a]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className="w-full bg-[#f8faf9] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[#111317] text-sm placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition-all"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-[#111317] mb-2">
                Message <span className="text-[#16a34a]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                className="w-full bg-[#f8faf9] border border-[#e5e7eb] rounded-xl px-4 py-3 text-[#111317] text-sm placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#16a34a]/30 focus:border-[#16a34a] transition-all resize-none"
                placeholder="Tell us what you're building..."
              />
            </div>

            {isSent && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] text-xs text-[#15803d]">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>
                  Message sent directly to evogrowllp@gmail.com. We&apos;ll get back to you soon.
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-sm font-semibold text-white transition-colors disabled:opacity-60"
            >
              {isSubmitting ? (
                <>Sending... <Loader2 className="size-4 animate-spin" /></>
              ) : (
                <>Send Message <Send className="size-4" /></>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
