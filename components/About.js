"use client";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function About() {
  return (
    <section id="about" className="py-16 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <motion.p {...fadeUp(0)} className="text-purple-400 text-xs font-medium uppercase tracking-widest mb-3">
            About me
          </motion.p>
          <motion.h2 {...fadeUp(0.1)} className="text-3xl font-medium text-white mb-5 leading-snug">
            I build products clients<br />are proud to ship
          </motion.h2>
          <motion.p {...fadeUp(0.2)} className="text-white/50 text-sm leading-relaxed mb-4">
            I&apos;m a full-stack software engineer from Pakistan with 3+ years turning client
            ideas into production-ready web applications. My core stack is MERN and Laravel —
            I&apos;ve shipped everything from SaaS platforms and multi-tenant systems to AI-powered
            tools and e-commerce marketplaces.
          </motion.p>
          <motion.p {...fadeUp(0.3)} className="text-white/50 text-sm leading-relaxed mb-8">
            I focus on clean architecture, real-time features (Pusher, WebSockets), and
            performance. If you have a product idea, I can take it from Figma to deployed
            and scaled.
          </motion.p>
          <motion.div {...fadeUp(0.4)} className="flex gap-4 flex-wrap">
            <a
              href="https://github.com/shahroz-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium px-4 py-2 rounded-lg border border-white/10 text-white/60 hover:border-purple-500/50 hover:text-white transition-colors"
            >
              GitHub profile →
            </a>
            <a
              href="#contact"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 transition-colors"
            >
              Work with me →
            </a>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 gap-4">
          {[
            { label: "SaaS products", count: "3+", sub: "Subscription billing, Stripe, multi-tenancy" },
            { label: "API backends",  count: "6+", sub: "REST, Laravel Sanctum, Postman docs" },
            { label: "AI integrations", count: "2+", sub: "OpenAI, NLP-based ranking (PakLabour)" },
            { label: "Real-time apps", count: "4+", sub: "Pusher, Laravel Echo, WebSockets" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-dark-2 border border-white/5 rounded-xl p-5 card-hover"
            >
              <p className="text-2xl font-medium text-white mb-1">{item.count}</p>
              <p className="text-sm font-medium text-white/80 mb-1">{item.label}</p>
              <p className="text-xs text-white/35 leading-relaxed">{item.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
