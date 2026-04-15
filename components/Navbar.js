"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["About", "Projects", "Skills", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex-1">
          <span className="text-white font-medium text-[15px] tracking-tight">
          shahroz<span className="text-purple-400">.dev</span>
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex flex-1 items-center justify-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">
              {l}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex flex-1 items-center justify-end gap-3">
          <motion.a
            href="/sharhoz_software_engineer.pdf"
            download
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-sm font-medium px-4 py-2 rounded-lg bg-teal-400/10 border border-teal-400/40 text-teal-300 hover:bg-teal-400/20 transition-colors"
          >
            Download CV
          </motion.a>
          <a
            href="#contact"
            className="text-sm font-medium px-4 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-500/10 transition-colors"
          >
            Hire me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/70 hover:text-white"
          onClick={() => setOpen((o) => !o)}
        >
          <div className="flex flex-col gap-1.5">
            <span className={`block w-5 h-px bg-current transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-px bg-current transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-px bg-current transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-2/95 backdrop-blur-md border-b border-white/5 px-6 pb-4"
          >
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-white/60 hover:text-white text-sm border-b border-white/5 last:border-none"
              >
                {l}
              </a>
            ))}
            <div className="flex flex-wrap gap-2 mt-4">
              <motion.a
                href="/sharhoz_software_engineer.pdf"
                download
                whileTap={{ scale: 0.97 }}
                className="inline-block text-sm font-medium px-4 py-2 rounded-lg bg-teal-400/10 border border-teal-400/40 text-teal-300"
              >
                Download CV
              </motion.a>
              <a
                href="#contact"
                className="inline-block text-sm font-medium px-4 py-2 rounded-lg border border-purple-500 text-purple-400"
              >
                Hire me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
