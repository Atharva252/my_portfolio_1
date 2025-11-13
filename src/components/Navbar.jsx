"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";


export default function Navbar() {
  const path = usePathname();

  const nav = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <nav className="backdrop-blur-sm bg-[rgba(8,15,25,0.45)] border-b border-[rgba(255,255,255,0.04)] fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-3"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#38bdf8] to-[#8b5cf6] flex items-center justify-center text-black font-bold">
            AB
          </div>
          <div className="text-sm font-semibold">Atharva Bhintade</div>
        </motion.div>

        <div className="flex items-center space-x-6 text-sm">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={`relative px-2 py-1 ${path === n.href ? 'text-accent' : 'text-softText/90'}`}>
              {n.name}
              {path === n.href && <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-accent rounded" />}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
