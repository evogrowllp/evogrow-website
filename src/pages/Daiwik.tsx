import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, Linkedin, ArrowLeft } from "lucide-react";

const Daiwik = () => {
  return (
    <div className="bg-[#f5f5f2] text-[#121212]">
      <div className="gutter-container px-6 md:px-12 py-14 md:py-20">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 text-sm text-[#737373] hover:text-[#121212] transition-colors mb-10"
        >
          <ArrowLeft size={16} /> Back to About
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-5 aspect-square rounded-2xl overflow-hidden bg-white border border-[#dcdcda] p-2"
          >
            <img
              src="/daiwik.jpg"
              alt="Portrait of Daiwik"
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-7 space-y-6"
          >
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#16a34a] mb-2">
                Media Production Team
              </p>
              <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl text-[#121212]">
                Daiwik
              </h1>
            </div>

            <p className="text-[#525252] text-[16px] leading-relaxed">
              Part of EvoGrow&apos;s Media Production Team, driving commercial
              production, visual storytelling, and digital content development
              that elevate brand and product launches.
            </p>

            <div className="space-y-3 pt-2">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#737373]">
                Connect
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-sm">
                <a
                  href="https://www.linkedin.com/in/daiwik-mistry-7045a6275?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#dcdcda] hover:border-[#121212] transition-colors"
                >
                  <Linkedin className="text-[#121212]" size={18} />
                  <span className="font-medium text-sm">LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/daiwik_photo?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#dcdcda] hover:border-[#121212] transition-colors"
                >
                  <Instagram className="text-[#121212]" size={18} />
                  <span className="font-medium text-sm">Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Daiwik;
