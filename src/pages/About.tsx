import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Zap } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const values = [
  {
    icon: Target,
    title: "Engineering Precision",
    desc: "From enterprise ERP architectures to future silicon layouts, every system is built for reliability and scale.",
  },
  {
    icon: Eye,
    title: "Long-Term Vision",
    desc: "We execute commercially in software and media today while investing in foundational hardware R&D for tomorrow.",
  },
  {
    icon: Zap,
    title: "Integrated Impact",
    desc: "Software, media production, and hardware under one roof — giving partners unified execution without silos.",
  },
];

const team = [
  { name: "Maha Akshay", role: "Founder", img: "/team-member-1.jpg", link: "/team/maha-akshay" },
  { name: "Direk", role: "Head of Media Production", img: "/daiwik.jpg", link: "/team/direk" },
];

const About = () => (
  <div className="pt-20">
    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-primary text-sm font-semibold uppercase tracking-widest mb-4"
        >
          About EvoGrow
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-8 break-words"
        >
          Software &amp; Media Today.{" "}
          <span className="gradient-text">Hardware Tomorrow</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl"
        >
          EvoGrow is a next-generation technology startup bridging software
          engineering, media production, and future hardware innovation. Today,
          our active operations focus on building scalable apps, web platforms,
          enterprise ERP systems, and high-impact media content — laying the
          operational and capital foundation for our upcoming R&amp;D in
          motherboards and semiconductors.
        </motion.p>
      </div>
    </section>

    <section className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            Leadership
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Executive <span className="gradient-text">team</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name || `member-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link to={member.link} className="group block cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                  <img
                    src={member.img}
                    alt={`Portrait of ${member.name}`}
                    width={600}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 object-[75%_center]"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-1 min-h-[28px] group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium min-h-[20px]">
                  {member.role}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-card/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="glass rounded-2xl p-6 sm:p-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">thesis</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
              <p>
                EvoGrow was founded by Maha Akshay with a clear conviction: the
                most resilient technology companies own both the digital platforms
                businesses run on and the narrative engines that scale them.
              </p>
              <p>
                In our current phase, we deliver mission-critical software — mobile
                applications, web platforms, and enterprise ERP systems — alongside
                full-scale media production and content development led by Direk.
              </p>
              <p>
                As we scale our commercial software and media divisions, EvoGrow is
                systematically building toward our long-term hardware roadmap:
                designing custom motherboards and semiconductor architectures for
                the next era of computing.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="glass rounded-2xl p-8 text-center">
            <p className="font-display text-5xl font-bold neon-text">3 Pillars</p>
            <p className="text-muted-foreground text-sm mt-2">
              Software · Media Production · Hardware R&amp;D
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-8 text-center">
              <p className="font-display text-4xl font-bold text-foreground">Phase 1</p>
              <p className="text-muted-foreground text-sm mt-2">
                Apps, Web, ERP &amp; Media
              </p>
            </div>
            <div className="glass rounded-2xl p-8 text-center">
              <p className="font-display text-4xl font-bold text-foreground">Phase 2</p>
              <p className="text-muted-foreground text-sm mt-2">
                Motherboards &amp; Silicon
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            Our Principles
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            What drives <span className="gradient-text">EvoGrow</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-8 text-center hover:neon-glow transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <v.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                {v.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {v.desc}
              </p>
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
          Partner with <span className="gradient-text">EvoGrow</span>.
        </h2>
        <LiquidButton asChild size="xxl" variant="default">
          <Link to="/contact">
            Let&apos;s Talk <ArrowRight className="ml-1 size-5" />
          </Link>
        </LiquidButton>
      </motion.div>
    </section>
  </div>
);

export default About;
