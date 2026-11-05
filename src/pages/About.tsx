import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Zap } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const values = [
  { icon: Target, title: "Precision", desc: "Every pixel, every word, every interaction is deliberate." },
  { icon: Eye, title: "Vision", desc: "We see possibilities where others see constraints." },
  { icon: Zap, title: "Impact", desc: "Design that doesn't just look good — it performs." },
];

const team = [
  { name: "Maha Akshay", role: "Founder", img: "/team-member-1.jpg", link: "/team/maha-akshay" },
  { name: "Daiwik", role: "Creative Marketing Head", img: "/daiwik.jpg", link: "/team/daiwik" },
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
          About Us
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-8 break-words"
        >
          We don't follow <span className="gradient-text">trends</span>.
          <br />
          We set them.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl"
        >
          The Vantage Creative was born from a single belief: great design is the
          most powerful competitive advantage a business can have. We're a
          collective of designers, strategists, and storytellers who obsess over
          craft and relentlessly pursue excellence.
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
            The Experts
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Our <span className="gradient-text">team</span>.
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
              {member.link ? (
                <Link to={member.link} className="group block cursor-pointer">
                  <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                    {member.img && (
                      <>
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
                      </>
                    )}
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-1 min-h-[28px] group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium min-h-[20px]">
                    {member.role}
                  </p>
                </Link>
              ) : (
                <div className="group">
                  <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                    <div className="w-full h-full bg-muted/10 border-2 border-dashed border-muted-foreground/20 rounded-2xl flex items-center justify-center">
                      <span className="text-muted-foreground/50 text-sm">More coming soon</span>
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-1 min-h-[28px]">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium min-h-[20px]">
                    {member.role}
                  </p>
                </div>
              )}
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
              Our <span className="gradient-text">story</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
              <p>
                Founded in 2024, we started as a small team of creatives who
                believed the design industry was broken — bloated agencies,
                cookie-cutter outputs, and disconnected strategies.
              </p>
              <p>
                We set out to build something different. A studio where every
                project gets the attention it deserves. Where strategy and
                aesthetics are inseparable. Where the output isn't just
                deliverables — it's transformation.
              </p>
              <p>
                Today, we work with startups, scale-ups, and established
                brands who share our ambition: to create work that is
                unmistakably excellent.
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
            <p className="font-display text-5xl font-bold neon-text">50+</p>
            <p className="text-muted-foreground text-sm mt-2">Projects Delivered</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-8 text-center">
              <p className="font-display text-4xl font-bold text-foreground">30+</p>
              <p className="text-muted-foreground text-sm mt-2">Happy Clients</p>
            </div>
            <div className="glass rounded-2xl p-8 text-center">
              <p className="font-display text-4xl font-bold text-foreground">3x</p>
              <p className="text-muted-foreground text-sm mt-2">Avg. ROI Boost</p>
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
            Our Values
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            What drives <span className="gradient-text">us</span>.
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
          Want to work <span className="gradient-text">together</span>?
        </h2>
        <LiquidButton asChild size="xxl" variant="default">
          <Link to="/contact">
            Let's Talk <ArrowRight className="ml-1 size-5" />
          </Link>
        </LiquidButton>
      </motion.div>
    </section>
  </div>
);

export default About;
