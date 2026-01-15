"use client";

import { motion } from "framer-motion";
import { IoStar } from "react-icons/io5";

const reviews = [
  {
    id: 1,
    name: "Alex M.",
    role: "Pro Gamer",
    text: "The focus is unreal. No jitters, just pure clarity for hours. It's become essential for my tournament prep.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah K.",
    role: "Software Engineer",
    text: "Finally an energy drink that doesn't make me crash at 2pm. I can code for 8 hours straight without losing my flow.",
    rating: 5,
  },
  {
    id: 3,
    name: "James R.",
    role: "Crossfit Athlete",
    text: "Hydration plus energy. The perfect combo for my morning sessions. Tastes amazing too.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section className="relative w-full bg-[#121212] py-32 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Trusted by the <span className="text-brand-red">Elite</span>
          </h2>
          <p className="text-white/60">Join thousands who have upgraded their performance.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-[#0a0a0a] border border-white/5 relative"
            >
              <div className="flex gap-1 text-brand-red mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <IoStar key={i} />
                ))}
              </div>
              <p className="text-white/80 mb-8 italic leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">
                    {review.name.charAt(0)}
                </div>
                <div>
                   <h4 className="font-display text-white font-bold">{review.name}</h4>
                   <p className="text-white/40 text-xs uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
