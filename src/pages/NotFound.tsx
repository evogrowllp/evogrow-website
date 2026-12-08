import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Home, Compass } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="pt-24 pb-20 px-6 flex items-center justify-center min-h-[70vh]">
      <div className="max-w-xl mx-auto text-center glass rounded-3xl p-10 md:p-14 space-y-6">
        <div className="w-16 h-16 rounded-2xl overflow-hidden glass p-2 flex items-center justify-center mx-auto mb-2 shadow-lg bg-white/95">
          <img src="/evogrow-logo.png" alt="EvoGrow Logo" className="w-full h-full object-contain rounded-xl" />
        </div>
        <h1 className="font-display text-6xl md:text-8xl font-bold neon-text">404</h1>
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
          Page Not Found
        </h2>
        <p className="text-muted-foreground text-base max-w-md mx-auto leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <LiquidButton asChild size="lg" variant="default">
            <Link to="/" className="inline-flex items-center gap-2">
              <Home size={18} /> Return Home
            </Link>
          </LiquidButton>
          <LiquidButton asChild size="lg" variant="outline">
            <Link to="/services" className="inline-flex items-center gap-2">
              <ArrowLeft size={18} /> Explore Services
            </Link>
          </LiquidButton>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
