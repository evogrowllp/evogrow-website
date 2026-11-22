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
  { label: "Branding", path: "/services" },
  { label: "Web Design", path: "/services" },
  { label: "UI/UX Design", path: "/services" },
  { label: "Ad Creatives", path: "/services" },
  { label: "Social Media Marketing", path: "/services" },
];

const Footer = () => (
  <footer className="border-t border-border bg-card/40 backdrop-blur-xl">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3 font-display font-bold text-xl mb-3 group">
            <img
              src="/logo.png"
              alt="The Vantage Creative Logo"
              className="w-8 h-8 rounded-lg object-contain shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <span>
              <span className="text-foreground">The Vantage</span>{" "}
              <span className="neon-text">Creative</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
            The only perspective that matters. We craft digital experiences that
            turn heads and drive results.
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
          © {new Date().getFullYear()} The Vantage Creative. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground">
          Crafted with precision & passion.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
