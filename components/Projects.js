"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    title: "Multi-tenant project management API",
    desc: "Full backend for teams to manage projects and tasks with user roles, file uploads, activity logs, and Stripe subscription billing.",
    tags: ["Laravel", "Stripe", "Multi-tenancy", "REST API"],
    category: "SaaS",
    color: "#534AB7",
    bg: "rgba(83,74,183,0.08)",
    github: "https://github.com/shahroz-tech/Multi_Tenant_Backend",
    docs: "https://documenter.getpostman.com/view/47147912/2sB3BBrCf5",
    highlight: "Postman documented · production-ready",
  },
  {
    title: "E-learning platform",
    desc: "Full-stack LMS with courses, quizzes, Redis queues for video processing, real-time notifications via Pusher, and role-based access.",
    tags: ["Laravel", "Next.js", "Redis", "Pusher", "PHPUnit"],
    category: "EdTech",
    color: "#1D9E75",
    bg: "rgba(29,158,117,0.08)",
    github: "https://github.com/shahroz-tech/e-learning-platform",
    highlight: "Laravel Horizon · Sanctum auth · unit tested",
  },
  {
    title: "Stripe subscription system",
    desc: "Full billing lifecycle — checkouts, plan upgrades/downgrades via artisan commands, webhooks, and real-time Pusher notifications.",
    tags: ["Laravel Cashier", "Stripe", "Pusher", "Webhooks"],
    category: "Billing",
    color: "#D85A30",
    bg: "rgba(216,90,48,0.08)",
    highlight: "Auto plan management · ngrok local testing",
  },
  {
    title: "PakLabour — labour marketplace",
    desc: "MERN platform for non-technical construction services. NLP-based profile ranking surfaces the best workers for each job category.",
    tags: ["MERN", "NLP", "MongoDB", "Node.js"],
    category: "AI",
    color: "#BA7517",
    bg: "rgba(186,117,23,0.08)",
    highlight: "NLP ranking · real-world impact",
  },
  {
    title: "Shop module",
    desc: "Full e-commerce module — product browsing, cart, order placement, admin dashboard, and role management for staff and customers.",
    tags: ["Laravel", "Blade", "MySQL", "Roles"],
    category: "E-commerce",
    color: "#993556",
    bg: "rgba(153,53,86,0.08)",
    github: "https://github.com/shahroz-tech/shop-module",
    highlight: "Staff & admin dashboards",
  },
  {
    title: "Secure file storage & sharing API",
    desc: "Upload, manage, and share files/folders with bulk download support and per-type policy enforcement via a RESTful API.",
    tags: ["Laravel", "Policies", "REST API", "File Storage"],
    category: "SaaS",
    color: "#185FA5",
    bg: "rgba(24,95,165,0.08)",
    highlight: "Policy-based access · bulk downloads",
  },
];

const CATS = ["All", "SaaS", "EdTech", "Billing", "AI", "E-commerce"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-16 px-6 max-w-6xl mx-auto">
      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-purple-400 text-xs font-medium uppercase tracking-widest mb-3"
      >
        What I&apos;ve built
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-3xl font-medium text-white mb-8"
      >
        Featured projects
      </motion.h2>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap mb-10">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
              active === c
                ? "bg-purple-500 border-purple-500 text-white"
                : "border-white/10 text-white/40 hover:border-white/20 hover:text-white/70"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="bg-dark-2 border border-white/5 rounded-xl p-6 card-hover flex flex-col"
            >
              <div
                className="w-9 h-9 rounded-lg mb-4 flex items-center justify-center"
                style={{ background: p.bg }}
              >
                <div className="w-3 h-3 rounded-sm" style={{ background: p.color }} />
              </div>

              <span
                className="text-[10px] font-medium px-2 py-0.5 rounded-full border mb-3 self-start"
                style={{
                  background: p.bg,
                  borderColor: `${p.color}44`,
                  color: p.color,
                }}
              >
                {p.category}
              </span>

              <h3 className="text-sm font-medium text-white mb-2 leading-snug">{p.title}</h3>
              <p className="text-xs text-white/40 leading-relaxed mb-4 flex-1">{p.desc}</p>

              <p className="text-[10px] text-white/25 mb-4 italic">{p.highlight}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/40 border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-auto">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/40 hover:text-white transition-colors"
                  >
                    GitHub →
                  </a>
                )}
                {p.docs && (
                  <a
                    href={p.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    API Docs →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
