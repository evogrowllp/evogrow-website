import { ShaderAnimation } from "@/components/ui/shader-lines";
import { motion } from "framer-motion";

export default function ShaderDemo() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center h-[650px] relative overflow-hidden rounded-3xl glass backdrop-blur-md">
          <ShaderAnimation />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center"
          >
            <h1 className="text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
              Shader Lines
            </h1>
            <p className="mt-4 text-white/60 font-medium">New UI Theme Integration</p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
