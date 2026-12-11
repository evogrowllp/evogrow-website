import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { footerLinks } from "@/data/socials";
import { EvoGrowMark } from "./EvoGrowMark";

const Footer = () => (
  <footer className="bg-[#0b0f17] text-white border-t border-white/10">
    <div className="max-w-[1380px] mx-auto px-6 md:px-14 py-16 md:py-20 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4ade80] mb-3">
          EvoGrow
        </p>
        <h2 className="font-bold text-[34px] sm:text-[48px] leading-[1.08] text-white">
          Ready to build with us?
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <Link
          to="/contact?intent=pilot"
          className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors"
        >
          Contact for Pilot <ArrowUpRight size={15} />
        </Link>
        <Link
          to="/contact?intent=investor"
          className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/20 hover:border-white/40 text-white text-sm font-semibold transition-colors"
        >
          Investor Brief
        </Link>
      </div>
    </div>

    <div className="max-w-[1380px] mx-auto px-6 md:px-14 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/95 p-1 flex items-center justify-center shrink-0">
          <EvoGrowMark className="w-full h-full" />
        </div>
        <div>
          <span className="font-bold text-[20px] tracking-tight">
            <span className="text-[#4ade80]">evo</span>
            <span className="text-white">grow</span>
          </span>
          <p className="text-xs text-white/55">
            Software · Media Production · Hardware R&amp;D
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 text-sm text-white/75">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <Link to="/services" className="hover:text-white transition-colors">Divisions</Link>
        <Link to="/portfolio" className="hover:text-white transition-colors">Projects</Link>
        <Link to="/about" className="hover:text-white transition-colors">About</Link>
        <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
      </div>

      <div className="flex gap-3">
        {footerLinks.map(({ icon: Icon, label, href, external }) => (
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
