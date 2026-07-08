"use client";

import { motion } from "framer-motion";
import SectionIntro from "@/components/SectionIntro";
import { Translation } from "@/lib/translations";

export default function Projects({ t }: { t: Translation }) {
  return (
    <section id="projects" className="section-shell">
      <SectionIntro eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />
      <div className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-5">
        {t.projects.items.map((item, index) => (
          <motion.article
            key={item}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            className="group relative min-h-[156px] overflow-hidden rounded-2xl border border-black/15 bg-white/70 p-4 text-black shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/30 hover:bg-white dark:border-white/15 dark:bg-neutral-950/75 dark:text-white dark:shadow-ink dark:hover:border-white/30 dark:hover:bg-neutral-900/80 sm:min-h-[210px] sm:rounded-3xl sm:p-5 lg:min-h-[238px]"
          >
            <div className="absolute inset-0 opacity-[0.16] [background:radial-gradient(ellipse_at_28%_18%,transparent_0_18%,rgba(0,0,0,0.34)_19%_20%,transparent_21%_34%,rgba(0,0,0,0.22)_35%_36%,transparent_37%),radial-gradient(ellipse_at_76%_78%,transparent_0_24%,rgba(0,0,0,0.26)_25%_26%,transparent_27%_44%,rgba(0,0,0,0.16)_45%_46%,transparent_47%)] dark:opacity-[0.24] dark:invert" />
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/80 via-white/30 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
            <div className="relative flex h-full flex-col justify-between gap-8">
              <span className="w-fit rounded-full border border-black/15 bg-white/60 px-3 py-1 text-[11px] font-bold text-zinc-700 backdrop-blur dark:border-white/20 dark:bg-white/10 dark:text-white/80 sm:text-xs">
                {t.projects.label}
              </span>
              <div>
                <p className="mb-2 font-mono text-xs text-zinc-500 dark:text-white/50 sm:mb-3">0{index + 1}</p>
                <h3 className="text-xl font-black leading-tight text-black dark:text-white sm:text-2xl">{item}</h3>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
