import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", path: "/about" },
  { label: "Divisions", path: "/services" },
  { label: "Projects", path: "/portfolio" },
  { label: "Contact", path: "/contact" },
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
      className="sticky top-0 z-50 w-full h-16 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0]"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-14 flex items-center justify-between h-full">
        <div className="flex items-center gap-12">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] rounded group"
          >
            <img
              src="/evogrow.jpeg"
              alt="EvoGrow Logo"
              className="w-8 h-8 rounded-md object-contain"
            />
            <span className="font-bold text-[21px] tracking-[-0.02em] leading-none">
              <span className="text-[#16a34a]">evo</span>
              <span className="text-[#0f172a]">grow</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = isLinkActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    active
                      ? "text-[#16a34a] font-semibold"
                      : "text-[#526071] hover:text-[#0f172a]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#16a34a]"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="hidden md:flex items-center">
          <Link
            to="/contact?intent=pilot"
            className="inline-flex items-center justify-center h-9 px-5 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold transition-colors"
          >
            Contact for Pilot
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="md:hidden text-[#0f172a] min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-black/5"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-[#e2e8f0] overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-medium py-1.5 ${
                    isLinkActive(link.path) ? "text-[#16a34a] font-semibold" : "text-[#526071]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact?intent=pilot"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center h-11 px-5 rounded-full bg-[#16a34a] text-white text-sm font-semibold"
              >
                Contact for Pilot
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
