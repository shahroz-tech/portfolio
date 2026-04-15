"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to send message.");
        return;
      }

      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-purple-400 text-xs font-medium uppercase tracking-widest mb-3 text-center"
        >
          Get in touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl font-medium text-white mb-3 text-center"
        >
          Have a project in mind?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/40 text-sm text-center mb-10"
        >
          I&apos;m open to freelance projects. Tell me what you need and I&apos;ll reply within 24 hours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="bg-dark-2 border border-white/5 rounded-2xl p-8"
        >
          {sent ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 rounded-full bg-teal-400/10 border border-teal-400/30 flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10l4 4 8-8" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-white font-medium mb-1">Message sent!</p>
              <p className="text-white/40 text-sm">I&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Your name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Smith"
                    className="w-full bg-white/5 border border-white/8 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-white/5 border border-white/8 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Tell me about your project</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="I need a Laravel API for my SaaS app with Stripe billing..."
                  className="w-full bg-white/5 border border-white/8 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
              >
                {loading ? "Sending..." : "Send message →"}
              </button>
              {error ? <p className="text-red-400 text-sm">{error}</p> : null}
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-white/5 flex justify-center gap-6">
            <a href="https://github.com/shahroz-tech" target="_blank" rel="noopener noreferrer"
               className="text-xs text-white/30 hover:text-white/70 transition-colors">GitHub</a>
            <a href="mailto:shahroztech@gmail.com"
               className="text-xs text-white/30 hover:text-white/70 transition-colors">Email</a>
            <a href="https://www.linkedin.com/in/muhammad-shahroz-shahzad-595882295/" target="_blank" rel="noopener noreferrer"
               className="text-xs text-white/30 hover:text-white/70 transition-colors">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
