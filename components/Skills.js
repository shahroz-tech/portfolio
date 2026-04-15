"use client";
import { motion } from "framer-motion";

const SKILLS = [
  {
    group: "Backend",
    color: "#534AB7",
    bg: "rgba(83,74,183,0.08)",
    items: ["Laravel", "Node.js", "Express.js", "REST APIs", "Laravel Sanctum", "Laravel Cashier", "Redis", "PHPUnit", "Laravel Horizon"],
  },
  {
    group: "Frontend",
    color: "#1D9E75",
    bg: "rgba(29,158,117,0.08)",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Blade Templates", "TypeScript"],
  },
  {
    group: "Database & infra",
    color: "#185FA5",
    bg: "rgba(24,95,165,0.08)",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Redis", "Docker", "Vercel", "ngrok"],
  },
  {
    group: "Real-time & AI",
    color: "#D85A30",
    bg: "rgba(216,90,48,0.08)",
    items: ["Pusher", "Laravel Echo", "WebSockets", "OpenAI API", "NLP", "LangChain"],
  },
  {
    group: "Payments & tools",
    color: "#BA7517",
    bg: "rgba(186,117,23,0.08)",
    items: ["Stripe", "Stripe Webhooks", "Postman", "Git", "Figma", "Jira"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-6 max-w-6xl mx-auto">
      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-purple-400 text-xs font-medium uppercase tracking-widest mb-3"
      >
        Tech stack
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-3xl font-medium text-white mb-12"
      >
        What I work with
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((group, gi) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.08 }}
            className="bg-dark-2 border border-white/5 rounded-xl p-5 card-hover"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-2 h-2 rounded-full" style={{ background: group.color }} />
              <p className="text-sm font-medium text-white/70">{group.group}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-full border"
                  style={{
                    background: group.bg,
                    borderColor: `${group.color}33`,
                    color: group.color,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
