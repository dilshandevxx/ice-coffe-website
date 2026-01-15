"use client";

import { motion } from "framer-motion";
import { IoFlash, IoFitness, IoWater, IoLeaf } from "react-icons/io5";

const features = [
  {
    id: 1,
    icon: <IoFlash className="w-8 h-8" />,
    title: "Rich Aroma",
    description: "Freshly roasted beans that awaken your senses before the first sip.",
  },
  {
    id: 2,
    icon: <IoFitness className="w-8 h-8" />,
    title: "Smooth Body",
    description: "Cold brewed for 24 hours to reduce acidity and enhance smoothness.",
  },
  {
    id: 3,
    icon: <IoLeaf className="w-8 h-8" />,
    title: "Ethically Sourced",
    description: "Direct trade partnerships ensuring fair wages for our farmers.",
  },
  {
    id: 4,
    icon: <IoWater className="w-8 h-8" />,
    title: "Nitro Infused",
    description: "Charged with nitrogen for a creamy texture and cascading pour.",
  },
];

export default function Features() {
  return (
    <section className="relative w-full bg-[#121212] py-32 px-4 md:px-12 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-dark-red/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center md:text-left"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Engineered for <br />
            <span className="text-brand-red">Peak Performance</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl">
            More than just an energy drink. It's a precision tool for your body and mind.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-red/30 transition-all duration-300 hover:bg-white/[0.07]"
            >
              <div className="mb-6 p-4 rounded-xl bg-brand-red/10 text-brand-red w-fit group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/50 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
