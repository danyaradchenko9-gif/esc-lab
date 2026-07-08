"use client";

import { motion } from "framer-motion";
import SectionIntro from "@/components/SectionIntro";
import { Translation } from "@/lib/translations";

export default function Projects({ t }: { t: Translation }) {
  return (
    <section id="projects" className="section-shell">
      <SectionIntro eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {t.projects.items.map((item, index) => (
          <motion.article
            key={item}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            className="group relative min-h-[260px] overflow-hidden rounded-3xl border border-black/15 bg-zinc-950 p-5 text-white shadow-ink dark:border-white/15"
          >
            <div className="absolute inset-0 opacity-30 [background:radial-gradient(ellipse_at_30%_18%,transparent_0_18%,rgba(255,255,255,0.32)_19%_20%,transparent_21%_34%,rgba(255,255,255,0.22)_35%_36%,transparent_37%),radial-gradient(ellipse_at_76%_78%,transparent_0_24%,rgba(255,255,255,0.28)_25%_26%,transparent_27%_44%,rgba(255,255,255,0.18)_45%_46%,transparent_47%)]" />
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="relative flex h-full flex-col justify-between">
              <span className="w-fit rounded-full border border-white/20 px-3 py-1 text-xs font-bold text-white/80">{t.projects.label}</span>
              <div>
                <p className="mb-3 font-mono text-xs text-white/50">0{index + 1}</p>
                <h3 className="text-2xl font-black leading-tight">{item}</h3>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
