import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="bg-white px-6 py-24 flex items-center justify-center min-h-[70vh]">
      <div className="max-w-md w-full mx-auto text-center border border-[#e5e7eb] rounded-2xl p-10 space-y-5">
        <div className="w-12 h-12 rounded-xl border border-[#e5e7eb] p-1.5 flex items-center justify-center mx-auto">
          <img src="/evogrow-logo.png" alt="EvoGrow Logo" className="w-full h-full object-contain" />
        </div>
        <h1 className="font-condensed font-extrabold text-6xl text-[#111317]">404</h1>
        <h2 className="font-condensed font-bold uppercase text-2xl text-[#111317]">
          Page Not Found
        </h2>
        <p className="text-[#5d6270] text-sm leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full bg-[#16a34a] text-white font-mono-tech text-[11px] uppercase tracking-[0.1em]"
          >
            <Home size={14} /> Return Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full border border-[#e5e7eb] text-[#111317] font-mono-tech text-[11px] uppercase tracking-[0.1em]"
          >
            <ArrowLeft size={14} /> Divisions
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
