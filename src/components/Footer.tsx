import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";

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
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const serviceItems = [
  { label: "App Development", path: "/services#software" },
  { label: "Website Development", path: "/services#software" },
  { label: "Enterprise ERP Systems", path: "/services#software" },
  { label: "Media & Content Production", path: "/services#media" },
  { label: "Hardware R&D Roadmap", path: "/services#hardware-roadmap" },
];

const Footer = () => (
  <footer className="border-t border-border bg-card/40 backdrop-blur-xl">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3 font-display font-bold text-xl mb-3 group">
            <img
              src="/evogrow-logo.png"
              alt="EvoGrow Logo"
              className="w-9 h-9 rounded-lg bg-white/95 p-0.5 object-contain shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <span>
              <span className="neon-text">evo</span>
              <span className="text-foreground">grow</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
            Engineering scalable software and high-impact media today.
            Building next-generation silicon and hardware for tomorrow.
          </p>
          <div className="flex gap-4 mt-6">
            {socialLinks.map(({ icon: Icon, label, href, external }) => (
              <a
                key={label}
                href={href}
                aria-label={`Visit our ${label}`}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-primary hover:neon-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
            Pages
          </h4>
          <div className="flex flex-col gap-3">
            {pageLinks.map((page) => (
              <Link
                key={page.label}
                to={page.path}
                className="text-sm text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                {page.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
            Services
          </h4>
          <div className="flex flex-col gap-3">
            {serviceItems.map((s) => (
              <Link
                key={s.label}
                to={s.path}
                className="text-sm text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} EvoGrow. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground">
          Software · Media Production · Hardware R&amp;D
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
