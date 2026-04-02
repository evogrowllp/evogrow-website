import { motion } from "framer-motion";
import { Instagram, Linkedin, Briefcase } from "lucide-react";

const MahaAkshay = () => {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden glass p-2"
          >
            <img 
              src="/team-member-1.jpg" 
              alt="Maha Akshay" 
              className="w-full h-full object-cover rounded-xl object-[75%_center]"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-2">
                Maha <span className="gradient-text">Akshay</span>
              </h1>
              <p className="text-xl text-primary font-medium tracking-wide uppercase">Creative Director</p>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              Passionate about building immersive digital experiences and compelling brand identities. Driving innovation and creativity at The Vantage Creative.
            </p>
            
            <div className="space-y-4 pt-4">
              <h3 className="font-display text-2xl font-bold">Connect</h3>
              <div className="flex flex-col gap-4">
                <a href="https://www.linkedin.com/in/maha-akshay-r-96690926a" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl glass hover:neon-glow transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Linkedin className="text-primary" size={20} />
                  </div>
                  <span className="font-medium text-lg">LinkedIn</span>
                </a>
                <a href="https://www.instagram.com/mac.9035?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl glass hover:neon-glow transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Instagram className="text-primary" size={20} />
                  </div>
                  <span className="font-medium text-lg">Instagram</span>
                </a>
                <a href="https://mahaakshay.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl glass hover:neon-glow transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Briefcase className="text-primary" size={20} />
                  </div>
                  <span className="font-medium text-lg">Portfolio</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MahaAkshay;
