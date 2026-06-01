"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Star, Clock, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { projects } from "@/data/portfolio";

const statusMap = {
  live: { label: "Live", icon: CheckCircle2, color: "text-green-500" },
  "in-progress": { label: "In Progress", icon: Clock, color: "text-yellow-500" },
  completed: { label: "Completed", icon: CheckCircle2, color: "text-blue-500" },
};

type Filter = "all" | "featured";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<Filter>("all");

  const shown = filter === "featured" ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" className="section-padding bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-blue-500 tracking-widest uppercase">Portofolio</span>
          <h2 className="text-4xl font-bold mt-2">
            Proyek <span className="gradient-text">Pilihan</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md mx-auto">
            Beberapa proyek yang pernah saya bangun dari ide hingga produksi.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-2 mb-10"
        >
          {(["all", "featured"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                filter === f
                  ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-md shadow-blue-500/25"
                  : "glass text-slate-600 dark:text-slate-400 hover:text-blue-500"
              }`}
            >
              {f === "all" ? "Semua" : "Featured"}
              {f === "featured" && <Star size={12} className="inline ml-1" />}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {shown.map((project, i) => {
            const status = statusMap[project.status as keyof typeof statusMap];
            const StatusIcon = status.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass rounded-2xl p-6 hover:border-blue-400/40 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Top: title + status */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    )}
                    <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">
                      {project.title}
                    </h3>
                  </div>
                  <span className={`flex items-center gap-1 text-xs font-medium ${status.color}`}>
                    <StatusIcon size={12} />
                    {status.label}
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-sm glass rounded-lg text-slate-600 dark:text-slate-400 hover:text-blue-500 hover:border-blue-400/50 transition-all"
                  >
                    <GithubIcon size={15} />
                    Code
                  </a>
                  {project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-violet-500 text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/alifnurvian212"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-slate-600 dark:text-slate-400 hover:text-blue-500 hover:border-blue-400/50 transition-all font-medium"
          >
            <GithubIcon size={18} />
            Lihat semua di GitHub
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
