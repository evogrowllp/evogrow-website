import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "ABOUT", path: "/about" },
  { label: "DIVISIONS", path: "/services" },
  { label: "CONTACT", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isLinkActive = (path: string) => {
    if (path === "/about") {
      return location.pathname === "/about" || location.pathname.startsWith("/team/");
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 w-full h-16 bg-white/95 backdrop-blur-md border-b border-[#eceef2]"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-14 flex items-center justify-between h-full">
        <div className="flex items-center gap-12">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] rounded group"
          >
            <img
              src="/evogrow-logo.png"
              alt="EvoGrow Logo"
              className="w-8 h-8 rounded-md object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-condensed font-extrabold uppercase text-[24px] tracking-tight leading-none">
              <span className="text-[#16a34a]">EVO</span>
              <span className="text-[#111317]">GROW</span>
            </span>
          </Link>

          {/* Desktop clean mono nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isLinkActive(link.path)
                    ? "text-[#16a34a] font-semibold"
                    : "text-[#5d6270] hover:text-[#111317]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center h-9 px-5 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] transition-colors"
          >
            GET IN TOUCH
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="md:hidden text-[#111317] min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-black/5"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-[#eceef2] overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`font-mono-tech text-xs uppercase tracking-[0.14em] py-1.5 ${
                    isLinkActive(link.path) ? "text-[#16a34a] font-semibold" : "text-[#5d6270]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center h-11 px-5 rounded-full bg-[#16a34a] text-white font-mono-tech text-xs uppercase tracking-[0.12em]"
              >
                GET IN TOUCH
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
