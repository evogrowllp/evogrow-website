import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export default function ShaderDemo() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[420px] md:h-[650px] relative overflow-hidden rounded-3xl glass backdrop-blur-md p-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
              Shader <span className="gradient-text">Lines</span>
            </h1>
            <p className="text-white/80 font-medium text-lg max-w-md mx-auto">
              Real-time WebGL GLSL wave animation integrated into the Royal Indigo design system.
            </p>
            <div className="pt-4 flex justify-center">
              <LiquidButton asChild size="lg" variant="default">
                <Link to="/" className="inline-flex items-center gap-2">
                  <ArrowLeft size={18} /> Return Home
                </Link>
              </LiquidButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
