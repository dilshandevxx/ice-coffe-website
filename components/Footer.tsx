"use client";

import Link from "next/link";
import { IoLogoInstagram, IoLogoTwitter, IoLogoYoutube, IoMail } from "react-icons/io5";

export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] pt-24 pb-12 px-4 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div className="col-span-1 md:col-span-2">
                <h2 className="font-display text-3xl font-bold text-white mb-6">
                    SCROLLY<span className="text-brand-red">.</span>
                </h2>
                <p className="text-white/40 max-w-sm mb-8">
                    Redefining energy for the modern creator. Precision engineered for flow state and endurance.
                </p>
                <div className="flex gap-4">
                    <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-red transition-colors">
                        <IoLogoInstagram />
                    </Link>
                    <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-red transition-colors">
                        <IoLogoTwitter />
                    </Link>
                    <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-red transition-colors">
                        <IoLogoYoutube />
                    </Link>
                </div>
            </div>

            {/* Links Column 1 */}
            <div>
                <h4 className="font-display text-white font-bold mb-6">Product</h4>
                <ul className="space-y-4">
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">Ingredients</Link></li>
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">Science</Link></li>
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">Reviews</Link></li>
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">Shop</Link></li>
                </ul>
            </div>

            {/* Links Column 2 */}
            <div>
                <h4 className="font-display text-white font-bold mb-6">Company</h4>
                <ul className="space-y-4">
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">About</Link></li>
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">Careeres</Link></li>
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">Contact</Link></li>
                    <li><Link href="#" className="text-white/40 hover:text-white transition-colors">Privacy Policy</Link></li>
                </ul>
            </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-sm">
                © {new Date().getFullYear()} Scrolly Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-white/20 text-sm">
                 <IoMail />
                 <span>hello@scrollysite.com</span>
            </div>
        </div>
      </div>
    </footer>
  );
}
