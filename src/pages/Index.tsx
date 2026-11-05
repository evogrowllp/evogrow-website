import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Monitor,
  Palette,
  Megaphone,
  Star,
  ChevronRight,
} from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const services = [
  { icon: Palette, title: "Branding", desc: "Forge identities that resonate and endure." },
  { icon: Monitor, title: "Web Design", desc: "Pixel-perfect sites that convert and captivate." },
  { icon: Sparkles, title: "UI/UX Design", desc: "Intuitive experiences users actually love." },
  { icon: Megaphone, title: "Ad Creatives", desc: "Scroll-stopping visuals that drive results." },
];

const projects = [
  { title: "Nexus Brand Identity", category: "Branding", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop" },
  { title: "Orbit SaaS Platform", category: "Web Design", img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop" },
  { title: "Pulse App Redesign", category: "UI/UX", img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop" },
];

const testimonials = [
  { name: "Arjun Mehta", role: "CEO, NovaTech", text: "The Vantage Creative didn't just build our website — they built our brand's digital soul." },
  { name: "Sarah Chen", role: "Founder, Lumière", text: "Working with them felt effortless. The output? Absolutely world-class." },
  { name: "Raj Patel", role: "CMO, Ascend", text: "Our conversions tripled within two months. They understand design and business." },
];

const Index = () => {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-36 pb-20">
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
            <span className="text-xs text-muted-foreground font-medium">
              Available for New Projects
            </span>
          </motion.div>

          <motion.h1
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6 break-words"
          >
            The only perspective
            <br />
            <span className="gradient-text">that matters.</span>
          </motion.h1>

          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Unleashing creativity through bold visuals, seamless interfaces,
            and limitless possibilities.
          </motion.p>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <LiquidButton asChild size="xxl" variant="default">
              <Link to="/contact">
                Let's Go
                <ArrowRight className="ml-1 size-5" />
              </Link>
            </LiquidButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#services"
          aria-label="Scroll to services overview"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1"
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-primary" />
          </div>
        </motion.a>
      </section>

      {/* Services Overview */}
      <section id="services" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Services that <span className="gradient-text">deliver</span>.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to="/services"
                  className="block h-full glass rounded-2xl p-8 group hover:neon-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-500"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <s.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects - Hidden for now
      <section className="section-padding bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-16"
          >
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
                Featured Work
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Selected <span className="gradient-text">projects</span>.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              View all <ChevronRight size={16} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-primary font-display font-semibold">
                      View Project
                    </span>
                  </div>
                </div>
                <p className="text-xs text-primary uppercase tracking-widest mb-1">
                  {p.category}
                </p>
                <h3 className="font-display font-semibold text-foreground">
                  {p.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              Why Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              The only perspective that{" "}
              <span className="gradient-text">matters</span>.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We don't just design — we strategize, craft, and obsess over every
              pixel until your brand feels unforgettable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Strategy First", desc: "Every design decision is backed by research and clear business goals." },
              { num: "02", title: "Obsessive Craft", desc: "We sweat the details so your audience feels the quality instantly." },
              { num: "03", title: "Results Driven", desc: "Beautiful design that actually converts visitors into loyal customers." },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative p-8"
              >
                <span className="font-display text-6xl font-bold text-primary/70 absolute top-0 left-4 select-none">
                  {item.num}
                </span>
                <div className="pt-12">
                  <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials 
      <section className="section-padding bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              Testimonials
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Client <span className="gradient-text">love</span>.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/90 leading-relaxed mb-6 text-sm">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-display font-semibold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Ready to stand <span className="gradient-text">out</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
              Let's create something extraordinary together. Your next big leap
              starts with a conversation.
            </p>
            <LiquidButton asChild size="xxl" variant="default">
              <Link to="/contact">
                Start Your Project
                <ArrowRight className="ml-1 size-5" />
              </Link>
            </LiquidButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
