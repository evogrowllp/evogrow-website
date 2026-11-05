import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const projects = [
  { title: "Nexus Brand Identity", category: "Branding", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=500&fit=crop" },
  { title: "Orbit SaaS Platform", category: "Web Design", img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=500&fit=crop" },
  { title: "Pulse App Redesign", category: "UI/UX", img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=500&fit=crop" },
  { title: "Aura Cosmetics Campaign", category: "Ad Creatives", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=500&fit=crop" },
  { title: "Vertex Fintech Branding", category: "Branding", img: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&h=500&fit=crop" },
  { title: "Bloom E-commerce", category: "Web Design", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=500&fit=crop" },
  { title: "Zenith Fitness App", category: "UI/UX", img: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=600&h=500&fit=crop" },
  { title: "Prism Social Campaign", category: "Social Media", img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=500&fit=crop" },
];

const Portfolio = () => (
  <div className="pt-24 pb-20">
    <section className="section-padding pt-0">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">
            Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-6 break-words">
            Our <span className="gradient-text">work</span>.
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A curated selection of projects that showcase our craft, creativity,
            and commitment to excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl border border-glass-border">
                <img
                  src={p.img}
                  alt={p.title}
                  width={600}
                  height={500}
                  className="w-full h-72 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent flex flex-col justify-end p-8">
                  <p className="text-xs text-primary uppercase tracking-widest mb-1 font-semibold">
                    {p.category}
                  </p>
                  <h2 className="font-display font-bold text-2xl text-foreground">
                    {p.title}
                  </h2>
                </div>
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
          Have a vision for your <span className="gradient-text">brand</span>?
        </h2>
        <p className="text-muted-foreground mb-8">
          Let's create an unforgettable experience together.
        </p>
        <LiquidButton asChild size="xxl" variant="default">
          <Link to="/contact">
            Start Your Project <ArrowRight className="ml-1 size-5" />
          </Link>
        </LiquidButton>
      </motion.div>
    </section>
  </div>
);

export default Portfolio;
