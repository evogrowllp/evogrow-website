import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, ArrowRight } from "lucide-react";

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

const pageLinks = [
  { label: "Home", path: "/" },
  { label: "Divisions", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const serviceItems = [
  { label: "App Development", path: "/services#software" },
  { label: "Website Development", path: "/services#web-development" },
  { label: "Enterprise ERP Systems", path: "/services#erp-systems" },
  { label: "Media & Content Production", path: "/services#media" },
  { label: "Motherboards & Semiconductors (R&D)", path: "/services#hardware-roadmap" },
];

const Footer = () => (
  <footer
    className="text-white border-t border-[#262626]"
    style={{ background: "linear-gradient(180deg, #1b1b1b 0%, #0a0a0a 32%)" }}
  >
    {/* Pre-footer architectural band */}
    <div className="max-w-[1280px] mx-auto border-x border-white/10 px-6 md:px-12 py-14 md:py-20 border-b border-white/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#4ade80] mb-3">
            EvoGrow · Software · Media · Future Silicon
          </p>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.02em] text-white max-w-2xl">
            Build your next platform with EvoGrow.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[10px] bg-white text-[#121212] text-sm font-semibold hover:bg-[#eaeae6] transition-colors"
          >
            Start a Conversation <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>

    {/* Main footer grid */}
    <div className="max-w-[1280px] mx-auto border-x border-white/10 px-6 md:px-12 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5 font-semibold text-xl mb-4 group">
            <img
              src="/evogrow-logo.png"
              alt="EvoGrow Logo"
              className="w-8 h-8 rounded-md bg-white p-0.5 object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="tracking-[-0.03em]">
              <span className="text-[#4ade80]">evo</span>
              <span className="text-white">grow</span>
            </span>
          </Link>
          <p className="text-white/65 text-sm max-w-sm leading-relaxed">
            Engineering scalable software and integrated media today. Building
            next-generation motherboards and semiconductors for tomorrow.
          </p>
          <div className="flex gap-3 mt-6">
            {socialLinks.map(({ icon: Icon, label, href, external }) => (
              <a
                key={label}
                href={href}
                aria-label={`Visit our ${label}`}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="w-10 h-10 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-mono-tech text-[11px] font-medium text-white/50 mb-4 uppercase tracking-widest">
            Company
          </h3>
          <div className="flex flex-col gap-3">
            {pageLinks.map((page) => (
              <Link
                key={page.label}
                to={page.path}
                className="text-sm text-white/75 hover:text-white transition-colors"
              >
                {page.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-mono-tech text-[11px] font-medium text-white/50 mb-4 uppercase tracking-widest">
            Divisions &amp; R&amp;D
          </h3>
          <div className="flex flex-col gap-3">
            {serviceItems.map((s) => (
              <Link
                key={s.label}
                to={s.path}
                className="text-sm text-white/75 hover:text-white transition-colors"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-white/50">
          © {new Date().getFullYear()} EvoGrow. All rights reserved.
        </p>
        <p className="font-mono-tech text-[11px] uppercase tracking-wider text-white/50">
          Software · Media Production · Hardware R&amp;D
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
