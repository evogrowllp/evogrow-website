import { Link } from "react-router-dom";
import { Instagram, Linkedin, Briefcase, ArrowLeft } from "lucide-react";

const MahaAkshay = () => {
  return (
    <div className="bg-white text-[#111317] py-16 md:py-24">
      <div className="max-w-[1100px] mx-auto px-6 md:px-14">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#5d6270] hover:text-[#111317] transition-colors mb-10"
        >
          <ArrowLeft size={15} /> Back to About
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 aspect-square rounded-2xl overflow-hidden border border-[#e5e7eb] bg-[#f3f4f6]">
            <img
              src="/team-member-1.jpg"
              alt="Portrait of Maha Akshay"
              width={600}
              height={600}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-[75%_center]"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop";
              }}
            />
          </div>

          <div className="md:col-span-7 space-y-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#16a34a]">
              FOUNDER
            </p>
            <h1 className="font-condensed font-extrabold uppercase text-[52px] sm:text-[64px] leading-[0.9] text-[#111317]">
              MAHA AKSHAY
            </h1>
            <p className="text-[#5d6270] text-[16px] leading-relaxed max-w-lg">
              Founder of EvoGrow, leading software engineering, media
              integration, and our long-term hardware roadmap in motherboards
              and semiconductors.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://www.linkedin.com/in/maha-akshay-r-96690926a"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#e5e7eb] hover:border-[#16a34a] text-sm font-medium transition-colors"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href="https://www.instagram.com/mac.9035?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#e5e7eb] hover:border-[#16a34a] text-sm font-medium transition-colors"
              >
                <Instagram size={16} /> Instagram
              </a>
              <a
                href="https://mahaakshay.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[#e5e7eb] hover:border-[#16a34a] text-sm font-medium transition-colors"
              >
                <Briefcase size={16} /> Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MahaAkshay;
