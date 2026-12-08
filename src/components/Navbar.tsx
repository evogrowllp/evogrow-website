import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Divisions", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isLinkActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/about") {
      return location.pathname === "/about" || location.pathname.startsWith("/team/");
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 w-full h-16 border-b border-[#dcdcda] bg-[#f5f5f2]/95 backdrop-blur-md"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between h-full">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 font-semibold text-lg tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] rounded group"
        >
          <img
            src="/evogrow-logo.png"
            alt="EvoGrow Logo"
            className="w-8 h-8 rounded-md bg-white border border-[#dcdcda] p-0.5 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-[20px] font-semibold tracking-[-0.03em]">
            <span className="text-[#16a34a]">evo</span>
            <span className="text-[#121212]">grow</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[14px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] rounded px-1.5 py-1 ${
                isLinkActive(link.path)
                  ? "text-[#121212] font-semibold"
                  : "text-[#737373] hover:text-[#121212]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="text-[14px] font-medium text-[#525252] hover:text-[#121212] transition-colors px-3 py-2 rounded-lg"
          >
            Investor Inquiry
          </Link>
          <Link
            to="/contact"
            className="synnax-btn-primary inline-flex items-center justify-center h-9 px-4 rounded-[10px] text-[13px] font-semibold text-white transition-all active:scale-[0.98]"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="md:hidden text-[#121212] min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]"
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
            className="md:hidden bg-[#f5f5f2] border-b border-[#dcdcda] overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base font-medium py-1.5 ${
                    isLinkActive(link.path)
                      ? "text-[#121212] font-semibold"
                      : "text-[#737373] hover:text-[#121212]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="synnax-btn-primary mt-2 inline-flex items-center justify-center h-11 px-5 rounded-[10px] text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
