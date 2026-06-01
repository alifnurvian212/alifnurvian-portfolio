"use client";

import { Code2, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
              <Code2 size={14} className="text-white" />
            </div>
            <span className="font-bold gradient-text">Alif Nurvian</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-slate-400 flex items-center gap-1.5">
            © 2026 — Dibuat dengan{" "}
            <Heart size={14} className="text-red-400 fill-red-400 inline" />{" "}
            menggunakan Next.js & Tailwind
          </p>

          {/* Back to top */}
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
          >
            <ArrowUp size={14} />
            Kembali ke atas
          </button>
        </div>
      </div>
    </footer>
  );
}
