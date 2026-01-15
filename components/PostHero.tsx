"use client";

import { motion } from "framer-motion";

export default function PostHero() {
  return (
    <section className="relative min-h-[50vh] bg-[#121212] px-4 py-24 md:px-12 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
        >
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                The Art of <span className="text-brand-red">Slow Brewing</span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl leading-relaxed">
                Time is our most important ingredient. We patiently extract the delicate flavors that others rush past, resulting in a finish that is impossibly smooth.
            </p>
            
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-12 h-1 w-32 bg-gradient-to-r from-transparent via-brand-red to-transparent mx-auto"
            />
        </motion.div>
      </div>
    </section>
  );
}
