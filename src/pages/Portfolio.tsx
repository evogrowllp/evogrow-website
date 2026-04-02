import { motion } from "framer-motion";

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
  <div className="pt-20">
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">
            Portfolio
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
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
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-72 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <p className="text-xs text-primary uppercase tracking-widest mb-1">
                    {p.category}
                  </p>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    View case study →
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Portfolio;
