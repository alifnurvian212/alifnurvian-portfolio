"use client";

import { motion } from "framer-motion";
import type { Easing } from "framer-motion";
import { ArrowRight, Mail, Sparkles, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { personal } from "@/data/portfolio";

const EASE: Easing = "easeOut";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden section-padding"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-violet-500/10 dark:bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03),transparent_60%)]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(to right, rgba(99,102,241,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-blue-600 dark:text-blue-400 mb-8 shadow-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            {personal.available ? "Available for work" : "Not available right now"}
            <Sparkles size={14} />
          </motion.div>

          {/* Name */}
          <motion.h1 {...fadeUp(0.2)} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-[1.1]">
            Hi, I&apos;m{" "}
            <span className="gradient-text">{personal.name}</span>
          </motion.h1>

          {/* Title */}
          <motion.p {...fadeUp(0.3)} className="text-2xl sm:text-3xl font-semibold text-slate-500 dark:text-slate-400 mb-6">
            {personal.title}
          </motion.p>

          {/* Tagline */}
          <motion.p {...fadeUp(0.4)} className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
            {personal.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUp(0.5)} className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <button
              onClick={() => scrollTo("#projects")}
              className="group flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium rounded-xl hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              Lihat Proyek
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="group flex items-center justify-center gap-2 px-6 py-3.5 glass text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:border-blue-400/50 hover:-translate-y-0.5 transition-all"
            >
              <Download size={16} />
              Download CV
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div {...fadeUp(0.6)} className="flex items-center justify-center gap-4">
            <span className="text-sm text-slate-400">Temukan saya di:</span>
            <div className="flex gap-3">
              {[
                { href: personal.github, icon: GithubIcon, label: "GitHub" },
                { href: personal.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
                { href: `mailto:${personal.email}`, icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 glass flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 hover:border-blue-400/50 hover:-translate-y-0.5 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-16 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-400">Scroll</span>
          <div className="w-5 h-8 border-2 border-slate-300 dark:border-slate-600 rounded-full flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.4 }}
              className="w-1 h-1.5 bg-blue-400 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
