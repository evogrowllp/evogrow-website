import { Link } from "react-router-dom";
import { Instagram, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card/40 backdrop-blur-xl">
    <div className="max-w-7xl mx-auto section-padding py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <h3 className="font-display font-bold text-xl mb-3">
            <span className="text-foreground">The Vantage</span>{" "}
            <span className="neon-text">Creative</span>
          </h3>
          <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
            The only perspective that matters. We craft digital experiences that
            turn heads and drive results.
          </p>
          <div className="flex gap-4 mt-6">
            {[Instagram, Twitter, Linkedin, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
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
            {["Services", "Portfolio", "About", "Contact"].map((page) => (
              <Link
                key={page}
                to={`/${page.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {page}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
            Services
          </h4>
          <div className="flex flex-col gap-3">
            {["Branding", "Web Design", "UI/UX", "Ad Creatives", "Social Media"].map(
              (s) => (
                <span key={s} className="text-sm text-muted-foreground">
                  {s}
                </span>
              )
            )}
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
