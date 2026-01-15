"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { IoBagHandleOutline } from "react-icons/io5";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-50 h-20 flex items-center justify-between px-6 md:px-12 transition-colors duration-300 ${
        scrolled ? "bg-[#121212]/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <Link href="/" className="font-display text-xl font-bold text-white tracking-widest">
        VELVET<span className="text-brand-red">.</span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link href="#features" className="text-sm text-white/70 hover:text-white transition-colors uppercase tracking-widest font-mono">
          Features
        </Link>
        <Link href="#ingredients" className="text-sm text-white/70 hover:text-white transition-colors uppercase tracking-widest font-mono">
          Ingredients
        </Link>
        <Link href="#reviews" className="text-sm text-white/70 hover:text-white transition-colors uppercase tracking-widest font-mono">
          Reviews
        </Link>
      </div>

      <button className="group flex items-center gap-2 px-5 py-2.5 bg-white text-black font-bold uppercase tracking-wider text-xs hover:bg-brand-red hover:text-white transition-colors duration-300">
        <span>Shop Now</span>
        <IoBagHandleOutline className="text-lg" />
      </button>
    </motion.nav>
  );
}
