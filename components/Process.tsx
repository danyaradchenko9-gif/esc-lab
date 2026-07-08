"use client";

import { motion } from "framer-motion";
import SectionIntro from "@/components/SectionIntro";
import { Translation } from "@/lib/translations";

export default function Process({ t }: { t: Translation }) {
  return (
    <section id="process" className="section-shell">
      <SectionIntro eyebrow={t.process.eyebrow} title={t.process.title} subtitle={t.process.subtitle} />
      <div className="relative grid gap-3 md:grid-cols-6 md:gap-4">
        <div className="absolute left-0 right-0 top-10 hidden h-px bg-black/20 dark:bg-white/20 md:block" />
        {t.process.steps.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="relative flex items-center gap-4 rounded-2xl border border-black/15 bg-white/78 p-4 shadow-sm backdrop-blur dark:border-white/15 dark:bg-white/[0.08] md:block md:rounded-3xl md:p-5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black font-mono text-xs font-bold text-white dark:bg-white dark:text-black md:mb-7 md:h-10 md:w-10">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-lg font-black text-black dark:text-white">{step}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
