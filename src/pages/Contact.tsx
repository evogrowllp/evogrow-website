import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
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
        description: "Please write at least 10 characters so we understand your project.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    const subject = `New Project Inquiry from ${form.name}`;
    const body = `New Project Inquiry from The Vantage Creative Website:\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    const mailtoUrl = `mailto:maha30r@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    toast({
      title: "Opening Email Client...",
      description: "Connecting you with maha30r@gmail.com.",
    });

    // Provide immediate user feedback and open the mail client without wiping data prematurely
    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setIsSent(true);
    }, 600);
  };

  return (
    <div className="pt-24 pb-20">
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">
              Get in Touch
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
              Start your <span className="gradient-text">project</span>.
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Have a vision? Let's bring it to life. Fill out the form and we'll
              get back to you within 24 hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="glass rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">Email</p>
                    <a
                      href="mailto:maha30r@gmail.com"
                      className="text-muted-foreground text-sm hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                    >
                      maha30r@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">Location</p>
                    <p className="text-muted-foreground text-sm">Bengaluru, India · Remote Worldwide</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              onSubmit={handleSubmit}
              noValidate
              className="glass rounded-2xl p-6 sm:p-8 md:p-10 space-y-6"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-2">
                  Name <span className="text-primary">*</span>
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
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-2">
                  Email <span className="text-primary">*</span>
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
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-2">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={1000}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              {isSent && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>Email client prompted. If it didn't open automatically, feel free to email directly at maha30r@gmail.com</span>
                </div>
              )}

              <LiquidButton
                type="submit"
                size="xl"
                variant="default"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <>Sending... <Loader2 className="ml-1 size-4 animate-spin" /></>
                ) : (
                  <>Send Message <Send className="ml-1 size-4" /></>
                )}
              </LiquidButton>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
