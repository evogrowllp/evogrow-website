import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Instagram, Twitter, Linkedin } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }

    // Format the WhatsApp message
    const phoneNumber = "7892030191";
    const text = `New Project Inquiry from The Vantage Creative Website:\n\n*Name:* ${form.name}\n*Email:* ${form.email}\n*Message:* ${form.message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

    // Show toast and redirect
    toast({ title: "Redirecting to WhatsApp...", description: "Connecting you with our team." });
    
    // Small delay to let the toast be seen
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setForm({ name: "", email: "", message: "" });
    }, 1000);
  };

  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">
              Get in Touch
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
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
              <div className="glass rounded-2xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">Email</p>
                    <p className="text-muted-foreground text-sm">hello@thevantagecreative.com</p>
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

              <div className="glass rounded-2xl p-8">
                <p className="font-display font-semibold text-foreground text-sm mb-4">Follow us</p>
                <div className="flex gap-3">
                  {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 md:p-10 space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={1000}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <LiquidButton type="submit" size="xl" variant="default" className="w-full">
                Send Message <Send className="ml-1 size-4" />
              </LiquidButton>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
