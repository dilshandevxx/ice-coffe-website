"use client";

import { motion } from "framer-motion";

const ingredients = [
  { name: "Columbian Arabica", amount: "100%", benefit: "Origin" },
  { name: "Triple Filtered Water", amount: "pH 7.0", benefit: "Purity" },
  { name: "Nitro Charge", amount: "High", benefit: "Texture" },
  { name: "Cacao Extract", amount: "50mg", benefit: "Flavor" },
];

export default function Ingredients() {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-32 px-4 md:px-12 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Text Content */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8">
            Pure Power. <br />
            <span className="text-white/40">Zero Compromise.</span>
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-lg">
            Every molecule is selected for a specific purpose. We believe in total transparency and clinical-grade dosages.
          </p>

          <div className="space-y-6">
            {ingredients.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-between p-4 border-b border-white/10 hover:border-brand-red/50 transition-colors group"
              >
                <div>
                  <h4 className="font-display text-xl font-medium text-white group-hover:text-brand-red transition-colors">{item.name}</h4>
                  <p className="text-sm text-white/40">{item.benefit}</p>
                </div>
                <div className="font-display text-2xl font-bold text-white/20 group-hover:text-white transition-colors">
                  {item.amount}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Visual/Specs */}
        <div className="relative h-[600px] flex items-center justify-center">
             {/* Decorative Circles */}
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-[500px] h-[500px] border border-white/5 rounded-full border-dashed"
            />
            <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-[350px] h-[350px] border border-white/5 rounded-full"
            />
            
            {/* Center Focus */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative z-10 w-full h-full flex items-center justify-center"
            >
               {/* This would be a great place for a 3D model or a transparent can image. 
                   For now, we use a stylized typographic representation. */}
               <div className="text-center">
                   <h3 className="font-display text-[120px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent leading-none select-none">
                       100%
                   </h3>
                   <p className="text-brand-red uppercase tracking-[0.5em] text-sm mt-4 font-bold">Performance</p>
               </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
