"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, Coffee, Code, Briefcase } from "lucide-react";
import { personal, experiences } from "@/data/portfolio";

const stats = [
  { icon: Code, label: "Proyek Selesai", value: "20+" },
  { icon: Coffee, label: "Cangkir Kopi", value: "∞" },
  { icon: Briefcase, label: "Tahun Pengalaman", value: "2+" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-padding bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-blue-500 tracking-widest uppercase">Tentang Saya</span>
          <h2 className="text-4xl font-bold mt-2">
            Kenalan dengan <span className="gradient-text">Saya</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Avatar area */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Avatar placeholder */}
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-3xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 dark:from-blue-500/10 dark:to-violet-500/10 border-2 border-blue-200/30 dark:border-blue-500/20 flex items-center justify-center shadow-2xl shadow-blue-500/10">
                <div className="w-40 h-40 lg:w-52 lg:h-52 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-7xl font-bold text-white shadow-lg">
                  AN
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 glass px-3 py-2 rounded-xl text-sm font-medium shadow-lg">
                <span className="text-green-500">●</span> Available
              </div>
              <div className="absolute -bottom-4 -left-4 glass px-3 py-2 rounded-xl text-sm font-medium shadow-lg flex items-center gap-2">
                <MapPin size={14} className="text-blue-500" />
                {personal.location}
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8">
              {personal.bio}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass rounded-2xl p-4 text-center"
                >
                  <Icon size={20} className="text-blue-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold gradient-text">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Experience Timeline */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Calendar size={16} className="text-blue-500" />
                Pengalaman
              </h3>
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex gap-4 p-4 glass rounded-xl"
                >
                  <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2" />
                  <div>
                    <div className="text-xs text-blue-500 font-semibold mb-0.5">{exp.year}</div>
                    <div className="font-semibold text-slate-800 dark:text-slate-200">{exp.role}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{exp.company}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{exp.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
