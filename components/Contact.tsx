"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, CheckCircle2, Loader2 } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import { personal } from "@/data/portfolio";

const socials = [
  { icon: GithubIcon, label: "GitHub", href: personal.github, username: "@alifnurvian212" },
  { icon: LinkedinIcon, label: "LinkedIn", href: personal.linkedin, username: "Alif Nurvian" },
  { icon: TwitterIcon, label: "Twitter", href: personal.twitter, username: "@alifnurvian" },
  { icon: Mail, label: "Email", href: `mailto:${personal.email}`, username: personal.email },
];

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    // Simulate sending (replace with real API call e.g. Resend/Formspree)
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setFormState("idle"), 3000);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-blue-500 tracking-widest uppercase">Kontak</span>
          <h2 className="text-4xl font-bold mt-2">
            Mari <span className="gradient-text">Berkolaborasi</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md mx-auto">
            Punya proyek menarik? Atau sekadar ingin ngobrol soal teknologi? Saya siap!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass rounded-2xl p-8 h-full">
              <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">
                Hubungi Saya
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                Saya terbuka untuk proyek freelance, diskusi teknis, atau kolaborasi
                open source. Response time biasanya dalam 24 jam.
              </p>

              <div className="space-y-4">
                {socials.map(({ icon: Icon, label, href, username }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-400/30 border border-transparent transition-all group"
                  >
                    <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-500 group-hover:text-blue-500 transition-colors">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">{label}</div>
                      <div className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-500 transition-colors">
                        {username}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                  Nama
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Nama kamu"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="email@kamu.com"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                  Pesan
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Ceritakan proyekmu..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={formState === "loading" || formState === "success"}
                className="w-full flex items-center justify-center gap-2 py-3.5 font-medium rounded-xl transition-all disabled:opacity-70
                  bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:opacity-90 shadow-lg shadow-blue-500/25"
              >
                {formState === "loading" && <Loader2 size={18} className="animate-spin" />}
                {formState === "success" && <CheckCircle2 size={18} />}
                {formState === "idle" && <Send size={18} />}
                {formState === "loading"
                  ? "Mengirim..."
                  : formState === "success"
                  ? "Terkirim!"
                  : "Kirim Pesan"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
