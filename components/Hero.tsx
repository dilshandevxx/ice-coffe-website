"use client";

import { useRef } from "react";
import { useScroll, useSpring, useTransform, motion } from "framer-motion";
import ScrollCanvas from "./ScrollCanvas";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001,
  });

  // --- Text Animations ---

  // 1. Intro (0% - 20%)
  const opacity1 = useTransform(smoothProgress, [0.05, 0.15, 0.20, 0.25], [0, 1, 1, 0]);
  const y1 = useTransform(smoothProgress, [0.05, 0.25], [50, -50]);

  // 2. Emerge (25% - 40%)
  const opacity2 = useTransform(smoothProgress, [0.25, 0.30, 0.40, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(smoothProgress, [0.25, 0.45], [50, -50]);

  // 3. Impact (45% - 65%)
  const opacity3 = useTransform(smoothProgress, [0.45, 0.50, 0.60, 0.65], [0, 1, 1, 0]);
  const scale3 = useTransform(smoothProgress, [0.45, 0.65], [0.9, 1.1]);

  // 4. Premium (70% - 90%)
  const opacity4 = useTransform(smoothProgress, [0.70, 0.75, 0.85, 0.90], [0, 1, 1, 0]);
  const x4 = useTransform(smoothProgress, [0.70, 0.90], [-50, 0]);


  return (
    <div ref={containerRef} className="relative h-[600vh] bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas Layer */}
        <div className="absolute inset-0 z-0">
          <ScrollCanvas scrollProgress={smoothProgress} />
        </div>

        {/* Text Layer 1: Intro */}
        <motion.div 
            style={{ opacity: opacity1, y: y1 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center"
        >
            <h1 className="font-display text-6xl md:text-8xl font-black tracking-tighter text-white uppercase drop-shadow-2xl mb-6">
                Velvet <span className="text-brand-red">Roast</span>
            </h1>
            <p className="max-w-md mx-auto text-xl md:text-2xl text-white/80 font-light tracking-wide mb-10 leading-relaxed">
                Experience the bold depth of responsibly sourced <br/> artisan cold brew.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 pointer-events-auto">
                <button className="px-8 py-3 bg-brand-red text-white font-bold uppercase tracking-wider rounded-full hover:bg-brand-dark-red transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(192,160,96,0.3)]">
                    Taste the Difference
                </button>
                <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold uppercase tracking-wider rounded-full hover:bg-white/20 transition-all">
                    Our Process
                </button>
            </div>

             {/* Scroll Indicator */}
             <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 flex flex-col items-center gap-2"
             >
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Scroll to Brew</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-brand-red to-white/0"></div>
             </motion.div>
        </motion.div>

        {/* Text Layer 2: Emerge */}
        <motion.div 
            style={{ opacity: opacity2, y: y2 }}
            className="absolute inset-x-0 bottom-[20%] z-10 text-center pointer-events-none"
        >
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white uppercase">
                Slow Dripped
            </h2>
             <p className="text-sm md:text-base text-brand-red font-mono tracking-widest mt-2">
                COLD BREWED FOR 24H
            </p>
        </motion.div>

        {/* Text Layer 3: Impact */}
        <motion.div 
            style={{ opacity: opacity3, scale: scale3 }}
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
        >
             <h2 className="font-display text-[10vw] font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent opacity-80 leading-none">
                AWAKEN
            </h2>
        </motion.div>

         {/* Text Layer 4: Premium */}
         <motion.div 
            style={{ opacity: opacity4, x: x4 }}
            className="absolute right-[10%] top-[40%] z-10 text-right pointer-events-none"
        >
             <h3 className="font-display text-5xl md:text-7xl font-bold text-white">
                Artisan
            </h3>
            <p className="text-xl text-white/50 max-w-xs ml-auto mt-4 leading-relaxed font-light">
                Every bean selected for its unique profile and rich finish.
            </p>
        </motion.div>

      </div>
    </div>
  );
}
