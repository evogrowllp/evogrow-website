import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Smartphone,
  Globe,
  Database,
  Film,
  CircuitBoard,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const activeDivisions = [
  {
    id: "software",
    icon: Smartphone,
    badge: "Active · Software Division",
    title: "App Development",
    desc: "End-to-end mobile application engineering for iOS, Android, and cross-platform ecosystems with resilient cloud backends.",
    features: ["iOS & Android", "Cross-Platform Apps", "Cloud-Native APIs", "Real-Time Sync"],
  },
  {
    id: "web-development",
    icon: Globe,
    badge: "Active · Software Division",
    title: "Website & Platform Development",
    desc: "High-performance web applications, SaaS portals, and enterprise digital experiences engineered for speed and conversion.",
    features: ["SaaS Platforms", "Enterprise Web Apps", "E-Commerce Systems", "Headless Architecture"],
  },
  {
    id: "erp-systems",
    icon: Database,
    badge: "Active · Software Division",
    title: "Enterprise ERP Systems",
    desc: "Tailored ERP software that unifies inventory, finance, HR, supply chain, and executive analytics in one secure platform.",
    features: ["Workflow Automation", "Role-Based Access", "Real-Time Analytics", "Legacy Integration"],
  },
  {
    id: "media",
    icon: Film,
    badge: "Active · Media Division",
    title: "Media Production & Content Development",
    desc: "Led by Direk, our integrated media arm crafts commercial video, brand storytelling, and high-impact digital content ecosystems.",
    features: ["Video Production", "Content Strategy", "Brand Storytelling", "Campaign Creative"],
  },
];

const futureHardware = [
  {
    icon: CircuitBoard,
    badge: "Future R&D Roadmap",
    title: "Motherboards",
    desc: "Custom-engineered system board architectures designed for high-throughput compute, thermal efficiency, and industrial reliability.",
    features: ["Multi-Layer PCB R&D", "Power Delivery Architecture", "Thermal Optimization", "Modular I/O"],
  },
  {
    icon: Cpu,
    badge: "Future R&D Roadmap",
    title: "Semiconductors",
    desc: "Long-term semiconductor and silicon design initiatives focused on next-generation processing efficiency and specialized workloads.",
    features: ["Silicon Architecture", "SoC Prototyping", "Edge Compute R&D", "Hardware-Software Co-Design"],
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
          Divisions &amp; Capabilities
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-6 break-words"
        >
          Execution today. <span className="gradient-text">Hardware tomorrow</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto"
        >
          EvoGrow currently focuses on delivering enterprise software and integrated
          media production, while investing in long-term R&amp;D for motherboards and semiconductors.
        </motion.p>
      </div>
    </section>

    {/* Active Divisions */}
    <section className="section-padding pt-0">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">
            Current Focus
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Active <span className="gradient-text">Divisions</span>
          </h2>
        </div>

        <div className="grid gap-8">
          {activeDivisions.map((s, i) => (
            <motion.div
              id={s.id}
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 group hover:neon-glow transition-all duration-500 scroll-mt-24"
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <s.icon className="text-primary" size={28} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10 text-primary">
                    {s.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                  {s.title}
                </h3>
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
      </div>
    </section>

    {/* Future Hardware R&D */}
    <section id="hardware-roadmap" className="section-padding pt-0 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-2">
            Long-Term R&amp;D Pipeline
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Future <span className="gradient-text">Hardware &amp; Silicon</span>
          </h2>
        </div>

        <div className="grid gap-8">
          {futureHardware.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 group hover:accent-glow transition-all duration-500"
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-14 h-14 rounded-xl bg-accent/15 flex items-center justify-center">
                    <s.icon className="text-accent" size={28} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent">
                    {s.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                  {s.title}
                </h3>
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
          Build with <span className="gradient-text">EvoGrow</span>.
        </h2>
        <p className="text-muted-foreground mb-8">
          Looking for enterprise software, media production, or strategic partnership?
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
