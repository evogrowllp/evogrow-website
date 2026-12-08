import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="gutter-container px-6 py-24 flex items-center justify-center min-h-[70vh]">
      <div className="max-w-lg w-full mx-auto text-center bg-white border border-[#dcdcda] rounded-2xl p-10 md:p-14 space-y-6 shadow-sm">
        <div className="w-14 h-14 rounded-xl border border-[#dcdcda] bg-[#f5f5f2] p-2 flex items-center justify-center mx-auto">
          <img src="/evogrow-logo.png" alt="EvoGrow Logo" className="w-full h-full object-contain" />
        </div>
        <h1 className="font-serif-display text-6xl md:text-7xl text-[#121212]">404</h1>
        <h2 className="font-serif-display text-2xl md:text-3xl text-[#121212]">
          Page Not Found
        </h2>
        <p className="text-[#737373] text-sm max-w-sm mx-auto leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link
            to="/"
            className="synnax-btn-primary inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] text-sm font-semibold text-white"
          >
            <Home size={16} /> Return Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] border border-[#dcdcda] bg-white text-sm font-medium text-[#121212] hover:bg-[#fafaf8] transition-colors"
          >
            <ArrowLeft size={16} /> Explore Divisions
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
