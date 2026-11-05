import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Palette,
  Monitor,
  Sparkles,
  Megaphone,
  Share2,
  ArrowRight,
} from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const services = [
  {
    icon: Palette,
    title: "Branding",
    desc: "From logos to full brand systems — we build identities that stand the test of time and trend.",
    features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Strategy"],
  },
  {
    icon: Monitor,
    title: "Web Design",
    desc: "High-performance websites that look stunning and convert visitors into loyal customers.",
    features: ["Landing Pages", "E-commerce", "Web Apps", "CMS Integration"],
  },
  {
    icon: Sparkles,
    title: "UI/UX Design",
    desc: "Intuitive interfaces that users love. Research-backed, pixel-perfect, and delightfully smooth.",
    features: ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
  },
  {
    icon: Megaphone,
    title: "Ad Creatives",
    desc: "Scroll-stopping ad designs for Meta, Google, and beyond. Performance meets artistry.",
    features: ["Social Ads", "Display Banners", "Video Ads", "A/B Testing"],
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Strategic content and campaigns that build communities and drive meaningful engagement.",
    features: ["Content Strategy", "Post Design", "Analytics", "Growth Hacking"],
  },
];

const Services = () => (
  <div className="pt-20">
    <section className="section-padding">
      <div className="max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-primary text-sm font-semibold uppercase tracking-widest mb-4"
        >
          Our Services
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-6 break-words"
        >
          What we <span className="gradient-text">do best</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto"
        >
          End-to-end creative solutions designed to elevate your brand and
          accelerate your growth.
        </motion.p>
      </div>
    </section>

    <section className="section-padding pt-0">
      <div className="max-w-7xl mx-auto grid gap-8">
        {services.map((s, i) => (
          <motion.div
            id={s.title.toLowerCase().replace(/[\s/]+/g, "-")}
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 group hover:neon-glow transition-all duration-500 scroll-mt-24"
          >
            <div>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <s.icon className="text-primary" size={28} />
              </div>
              <h2 className="font-display font-bold text-2xl text-foreground mb-3">
                {s.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {s.desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 items-start content-start">
              {s.features.map((f) => (
                <span
                  key={f}
                  className="px-4 py-2 rounded-full text-sm bg-secondary text-secondary-foreground font-medium"
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    <section className="section-padding bg-card/30 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Let's make it <span className="gradient-text">happen</span>.
        </h2>
        <p className="text-muted-foreground mb-8">
          Have a project in mind? We'd love to hear about it.
        </p>
        <LiquidButton asChild size="xxl" variant="default">
          <Link to="/contact">
            Get in Touch <ArrowRight className="ml-1 size-5" />
          </Link>
        </LiquidButton>
      </motion.div>
    </section>
  </div>
);

export default Services;
