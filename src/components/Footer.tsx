import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/mac.9035?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/maha-akshay-r-96690926a",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:maha30r@gmail.com",
    external: false,
  },
];

const Footer = () => (
  <footer className="bg-[#0b0f17] text-white border-t border-white/10">
    <div className="max-w-[1380px] mx-auto px-6 md:px-14 py-16 md:py-20 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-8">
      <div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#4ade80] mb-3">
          EVOGROW
        </p>
        <h2 className="font-condensed font-extrabold uppercase text-[44px] sm:text-[60px] leading-[0.9] text-white">
          READY TO BUILD WITH US?
        </h2>
      </div>
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] transition-colors shrink-0"
      >
        PARTNER WITH US <ArrowUpRight size={15} />
      </Link>
    </div>

    <div className="max-w-[1380px] mx-auto px-6 md:px-14 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div className="flex items-center gap-3">
        <img
          src="/evogrow-logo.png"
          alt="EvoGrow Logo"
          className="w-8 h-8 rounded-md bg-white p-0.5 object-contain"
        />
        <div>
          <span className="font-condensed font-extrabold uppercase text-[22px] tracking-tight">
            <span className="text-[#4ade80]">EVO</span>
            <span className="text-white">GROW</span>
          </span>
          <p className="text-xs text-white/55">
            Software · Media Production · Hardware R&amp;D
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-white/70">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <Link to="/services" className="hover:text-white transition-colors">Divisions</Link>
        <Link to="/about" className="hover:text-white transition-colors">About</Link>
        <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
      </div>

      <div className="flex gap-3">
        {socialLinks.map(({ icon: Icon, label, href, external }) => (
          <a
            key={label}
            href={href}
            aria-label={`Visit our ${label}`}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/75 hover:text-white hover:border-[#16a34a] transition-colors"
          >
            <Icon size={16} />
          </a>
        ))}
      </div>
    </div>

    <div className="max-w-[1380px] mx-auto px-6 md:px-14 pb-8 text-xs text-white/40 flex flex-col sm:flex-row justify-between gap-2">
      <span>© {new Date().getFullYear()} EvoGrow. All rights reserved.</span>
      <span>Software &amp; Media Today · Silicon Tomorrow</span>
    </div>
  </footer>
);

export default Footer;
