import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Smartphone,
  Globe,
  Database,
  Film,
  Cpu,
  CircuitBoard,
  Layers,
  Rocket,
  ShieldCheck,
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

const activeCapabilities = [
  {
    icon: Smartphone,
    title: "App Development",
    division: "Software",
    desc: "Native and cross-platform mobile applications engineered for speed, reliability, and scale.",
  },
  {
    icon: Globe,
    title: "Website Development",
    division: "Software",
    desc: "High-converting web platforms, SaaS dashboards, and modern digital storefronts.",
  },
  {
    icon: Database,
    title: "ERP Systems",
    division: "Software",
    desc: "Custom enterprise resource planning architectures that unify operations, finance, and workflows.",
  },
  {
    icon: Film,
    title: "Media & Content",
    division: "Media Production",
    desc: "End-to-end media production and content development that command attention and build category authority.",
  },
];

const futureRoadmap = [
  {
    icon: CircuitBoard,
    title: "Motherboards",
    status: "R&D Pipeline",
    desc: "Next-generation system boards engineered for high-efficiency compute, modularity, and thermal precision.",
  },
  {
    icon: Cpu,
    title: "Semiconductors",
    status: "Future Horizon",
    desc: "Long-term silicon architecture research aimed at powering intelligent edge and enterprise hardware.",
  },
];

const Index = () => {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-36 pb-20">
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
          {/* Startup Status Pill */}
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
            <span className="text-xs text-muted-foreground font-medium tracking-wide">
              Software · Media Production · Hardware R&amp;D
            </span>
          </motion.div>

          <motion.h1
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6 break-words"
          >
            Engineering Software &amp; Media.
            <br />
            <span className="gradient-text">Evolving Silicon.</span>
          </motion.h1>

          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            EvoGrow is a multi-disciplinary technology startup building enterprise
            software, apps, ERP systems, and high-impact media today — while
            laying the R&amp;D foundation for tomorrow&apos;s motherboards and semiconductors.
          </motion.p>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <LiquidButton asChild size="xxl" variant="default">
              <Link to="/contact">
                Partner With Us
                <ArrowRight className="ml-1 size-5" />
              </Link>
            </LiquidButton>
            <LiquidButton asChild size="xxl" variant="outline">
              <Link to="/services">Explore Divisions</Link>
            </LiquidButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#active-divisions"
          aria-label="Scroll to active divisions"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1"
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-primary" />
          </div>
        </motion.a>
      </section>

      {/* Active Divisions Overview */}
      <section id="active-divisions" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
                Active Focus · Commercial Engine
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Software &amp; Media <span className="gradient-text">in motion</span>.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
              Today, EvoGrow operates at the intersection of mission-critical software
              engineering and integrated media production — delivering measurable
              enterprise value from day one.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeCapabilities.map((s, i) => (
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
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <s.icon className="text-primary" size={24} />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      {s.division}
                    </span>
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

      {/* Future Hardware R&D Roadmap */}
      <section className="section-padding bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              Future Development · Hardware R&amp;D
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              The silicon <span className="gradient-text">horizon</span>.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              While our current commercial velocity is powered by software and media
              production, our long-term R&amp;D roadmap expands vertically into foundational
              compute hardware.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {futureRoadmap.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass rounded-2xl p-8 md:p-10 relative overflow-hidden group hover:neon-glow transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-accent/15 flex items-center justify-center">
                    <item.icon className="text-accent" size={28} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-accent/40 text-accent bg-accent/10">
                    {item.status}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investor & Startup Thesis */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              The EvoGrow Advantage
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Built for scale.{" "}
              <span className="gradient-text">Engineered for longevity</span>.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We pair immediate revenue-generating software and media capabilities
              with a disciplined deep-tech roadmap.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                icon: Layers,
                title: "Full-Stack Software",
                desc: "From mobile apps and web platforms to complex enterprise ERP systems, we ship production-grade architecture.",
              },
              {
                num: "02",
                icon: Rocket,
                title: "Integrated Media Engine",
                desc: "In-house production and content development led by Direk ensures every product launches with narrative power.",
              },
              {
                num: "03",
                icon: ShieldCheck,
                title: "Deep-Tech Trajectory",
                desc: "Software & media cashflow fuels our future hardware R&D in motherboards and semiconductor engineering.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative p-8 glass rounded-2xl"
              >
                <span className="font-display text-5xl font-bold text-primary/30 absolute top-5 right-6 select-none">
                  {item.num}
                </span>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <item.icon className="text-primary" size={22} />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Ready to build the <span className="gradient-text">future</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
              Whether you&apos;re an enterprise seeking custom software &amp; media
              or an investor exploring our roadmap, let&apos;s connect.
            </p>
            <LiquidButton asChild size="xxl" variant="default">
              <Link to="/contact">
                Connect With EvoGrow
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
