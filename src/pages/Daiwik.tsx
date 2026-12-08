import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, Linkedin, ArrowLeft } from "lucide-react";

const Daiwik = () => {
  return (
    <div className="pt-24 pb-20">
      <section className="section-padding pt-0">
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded py-1 px-2 -ml-2"
          >
            <ArrowLeft size={16} /> Back to About
          </Link>

          <div className="flex flex-col md:flex-row gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden glass p-2"
            >
                <img
                src="/daiwik.jpg"
                alt="Portrait of Direk"
                width={600}
                height={600}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover rounded-xl object-[75%_center]"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop";
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full md:w-1/2 space-y-6"
            >
              <div>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-2">
                  Direk
                </h1>
                <p className="text-xl text-primary font-medium tracking-wide uppercase">Head of Media Production</p>
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed">
                Leading media production and content development at EvoGrow. Crafting high-impact visual storytelling, commercial productions, and digital content ecosystems that power brand growth.
              </p>

              <div className="space-y-4 pt-4">
                <h2 className="font-display text-2xl font-bold text-foreground">Connect</h2>
                <div className="flex flex-col gap-4">
                  <a
                    href="https://www.linkedin.com/in/daiwik-mistry-7045a6275?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl glass hover:neon-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Linkedin className="text-primary" size={20} />
                    </div>
                    <span className="font-medium text-lg">LinkedIn</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <a
                    href="https://www.instagram.com/daiwik_photo?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl glass hover:neon-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Instagram className="text-primary" size={20} />
                    </div>
                    <span className="font-medium text-lg">Instagram</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Daiwik;
