import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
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

    const subject = `New Project / Investor Inquiry from ${form.name}`;
    const body = `New Inquiry from EvoGrow Website:\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    const mailtoUrl = `mailto:maha30r@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    toast({
      title: "Opening Email Client...",
      description: "Connecting you with maha30r@gmail.com.",
    });

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setIsSent(true);
    }, 600);
  };

  return (
    <div className="bg-[#f5f5f2] text-[#121212]">
      <div className="gutter-container px-6 md:px-12 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mb-14"
        >
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-3">
            Contact EvoGrow
          </p>
          <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em] text-[#121212] mb-4">
            Start a project or{" "}
            <span className="text-[#16a34a] italic">partner with us.</span>
          </h1>
          <p className="text-[#525252] text-[16px] leading-relaxed">
            Whether you need enterprise software, app/web development, ERP
            systems, media production, or want to connect as an investor, reach
            out below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-8 items-start">
          <div className="bg-white border border-[#dcdcda] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#f5f5f2] border border-[#dcdcda] flex items-center justify-center shrink-0">
                <Mail className="text-[#121212]" size={18} />
              </div>
              <div>
                <p className="font-semibold text-[#121212] text-sm">Email</p>
                <a
                  href="mailto:maha30r@gmail.com"
                  className="text-[#525252] text-sm hover:text-[#121212] transition-colors"
                >
                  maha30r@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#f5f5f2] border border-[#dcdcda] flex items-center justify-center shrink-0">
                <MapPin className="text-[#121212]" size={18} />
              </div>
              <div>
                <p className="font-semibold text-[#121212] text-sm">Location</p>
                <p className="text-[#525252] text-sm">Bengaluru, India · Remote Worldwide</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#efefef] text-xs text-[#737373] space-y-1">
              <p className="font-mono-tech uppercase tracking-wider text-[#121212]">
                Active Divisions
              </p>
              <p>App Dev · Web Dev · ERP Systems · Media Production</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-[#dcdcda] rounded-2xl p-6 sm:p-8 md:p-10 space-y-5"
          >
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#121212] mb-2">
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
                className="w-full bg-[#fafaf8] border border-[#dcdcda] rounded-xl px-4 py-3 text-[#121212] text-sm placeholder:text-[#8c8c8c] focus:outline-none focus:ring-2 focus:ring-[#121212]/20 focus:border-[#121212] transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#121212] mb-2">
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
                className="w-full bg-[#fafaf8] border border-[#dcdcda] rounded-xl px-4 py-3 text-[#121212] text-sm placeholder:text-[#8c8c8c] focus:outline-none focus:ring-2 focus:ring-[#121212]/20 focus:border-[#121212] transition-all"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-[#121212] mb-2">
                Message <span className="text-[#16a34a]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                className="w-full bg-[#fafaf8] border border-[#dcdcda] rounded-xl px-4 py-3 text-[#121212] text-sm placeholder:text-[#8c8c8c] focus:outline-none focus:ring-2 focus:ring-[#121212]/20 focus:border-[#121212] transition-all resize-none"
                placeholder="Tell us about your project or partnership inquiry..."
              />
            </div>

            {isSent && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] text-xs text-[#15803d]">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>
                  Email client prompted. If it didn&apos;t open automatically, email directly at maha30r@gmail.com
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="synnax-btn-primary w-full inline-flex items-center justify-center gap-2 h-12 rounded-[10px] text-sm font-semibold text-white transition-all disabled:opacity-60"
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
