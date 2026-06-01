"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/data/portfolio";

const techIcons: Record<string, string> = {
  "React / Next.js": "⚛️",
  "TypeScript": "🔷",
  "Tailwind CSS": "🎨",
  "Framer Motion": "✨",
  "Node.js / Express": "🟢",
  "PostgreSQL": "🐘",
  "Prisma ORM": "🔺",
  "REST & GraphQL": "🔗",
  "Git & GitHub": "🐙",
  "Docker": "🐳",
  "Vercel / Railway": "🚀",
  "Figma": "🎭",
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-blue-500 tracking-widest uppercase">Keahlian</span>
          <h2 className="text-4xl font-bold mt-2">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md mx-auto">
            Teknologi yang saya gunakan sehari-hari untuk membangun produk digital berkualitas.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="font-bold text-slate-700 dark:text-slate-200 mb-6 text-lg">
                {group.category}
              </h3>
              <div className="space-y-5">
                {group.items.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{techIcons[skill.name] ?? "💡"}</span>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-blue-500">{skill.level}%</span>
                    </div>
                    {/* Progress bar */}
                    <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 0.8, delay: 0.3 + gi * 0.1 + si * 0.05, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech badges row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-slate-400 mb-4">Dan terus belajar hal baru...</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Rust", "Bun", "Supabase", "tRPC", "Astro", "Three.js", "LangChain"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-medium glass rounded-full text-slate-500 dark:text-slate-400 hover:text-blue-500 hover:border-blue-400/50 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
