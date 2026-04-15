"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const PHRASES = ["MERN Stack", "Laravel Expert", "AI Integrations", "SaaS Builder"];

const ORBIT_TECH = [
  { label: "Laravel",  color: "#534AB7", bg: "rgba(83,74,183,0.15)",  border: "rgba(83,74,183,0.4)",  r: 130, dur: "8s",  deg: 0   },
  { label: "Next.js",  color: "#1D9E75", bg: "rgba(29,158,117,0.15)", border: "rgba(29,158,117,0.4)", r: 90,  dur: "6s",  deg: 90  },
  { label: "OpenAI",   color: "#D85A30", bg: "rgba(216,90,48,0.15)",  border: "rgba(216,90,48,0.4)",  r: 165, dur: "11s", deg: 200 },
  { label: "React",    color: "#185FA5", bg: "rgba(24,95,165,0.15)",  border: "rgba(24,95,165,0.4)",  r: 130, dur: "12s", deg: 180, reverse: true },
  { label: "Redis",    color: "#BA7517", bg: "rgba(186,117,23,0.15)", border: "rgba(186,117,23,0.4)", r: 90,  dur: "7s",  deg: 270, reverse: true },
  { label: "Stripe",   color: "#993556", bg: "rgba(153,53,86,0.15)",  border: "rgba(153,53,86,0.4)",  r: 165, dur: "9s",  deg: 60  },
];

function useTypewriter(phrases) {
  const [text, setText]       = useState("");
  const [phaseIdx, setPhase]  = useState(0);
  const [deleting, setDel]    = useState(false);
  const charRef = useRef(0);

  useEffect(() => {
    const phrase = phrases[phaseIdx];
    const speed  = deleting ? 55 : 90;
    const timer  = setTimeout(() => {
      if (!deleting) {
        charRef.current++;
        setText(phrase.slice(0, charRef.current));
        if (charRef.current === phrase.length) {
          setDel(true);
          clearTimeout(timer);
          setTimeout(() => setDel(true), 1400);
        }
      } else {
        charRef.current--;
        setText(phrase.slice(0, charRef.current));
        if (charRef.current === 0) {
          setDel(false);
          setPhase((p) => (p + 1) % phrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, phaseIdx, phrases]);

  return text;
}

function useCountUp(target, duration = 1200, delay = 400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      let start = 0;
      const step = target / (duration / 16);
      const id = setInterval(() => {
        start = Math.min(start + step, target);
        setVal(Math.round(start));
        if (start >= target) clearInterval(id);
      }, 16);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(t);
  }, [target, duration, delay]);
  return val;
}

export default function Hero() {
  const typed    = useTypewriter(PHRASES);
  const projects = useCountUp(10, 1000, 600);
  const techs    = useCountUp(12, 900, 700);
  const years    = useCountUp(3, 800, 800);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Rings */}
      {[260, 340, 420].map((size, i) => (
        <div
          key={size}
          className="absolute rounded-full border border-purple-500/10 animate-pulse2"
          style={{
            width: size,
            height: size,
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            animationDelay: `${i * 0.8}s`,
          }}
        />
      ))}

      {/* Orbiting tech dots */}
      <div className="absolute" style={{ top: "50%", left: "50%" }}>
        {ORBIT_TECH.map((t) => (
          <div
            key={t.label}
            className="orbit-dot absolute"
            style={{
              "--r": `${t.r}px`,
              "--dur": t.dur,
              "--dir": t.reverse ? "reverse" : "normal",
              transform: `rotate(${t.deg}deg) translateX(${t.r}px) rotate(-${t.deg}deg)`,
              marginLeft: -4,
              marginTop: -4,
            }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: t.color }}
            />
            <span
              className="absolute text-[10px] font-medium px-2 py-0.5 rounded-full border whitespace-nowrap left-3 -top-1"
              style={{ background: t.bg, borderColor: t.border, color: t.color }}
            >
              {t.label}
            </span>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex justify-center mb-6 mt-14"
        >
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border border-white/20 shadow-[0_0_45px_rgba(83,74,183,0.2)]">
            <Image
              src="/profile.jpg"
              alt="Muhammad Shahroz"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-teal-400/10 border border-teal-400/30 rounded-full px-3 py-1 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse2" />
          <span className="text-teal-400 text-xs font-medium">Available for freelance</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-medium text-white mb-2 leading-tight"
        >
          Muhammad Shahroz
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white/50 text-base mb-1"
        >
          Full-stack engineer
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-purple-400 font-medium text-sm mb-7 h-5"
        >
          {typed}
          <span className="inline-block w-0.5 h-4 bg-purple-400 align-bottom animate-blink ml-0.5" />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-3 justify-center flex-wrap"
        >
          <a
            href="#contact"
            className="text-sm font-medium px-5 py-2.5 rounded-lg bg-purple-500 text-white hover:bg-purple-600 transition-colors"
          >
            Let&apos;s work together
          </a>
          <a
            href="#projects"
            className="text-sm font-medium px-5 py-2.5 rounded-lg border border-white/15 text-white/80 hover:border-white/30 hover:text-white transition-colors"
          >
            View projects
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex gap-10 justify-center mt-10"
        >
          {[
            { val: projects, suffix: "+", label: "Projects" },
            { val: techs,    suffix: "+", label: "Technologies" },
            { val: years,    suffix: "+", label: "Years exp." },
          ].map(({ val, suffix, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-medium text-white">
                {val}{suffix}
              </p>
              <p className="text-[11px] text-white/40 mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-white/25 text-xs">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}
