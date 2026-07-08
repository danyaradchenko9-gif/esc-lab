"use client";

import { motion } from "framer-motion";
import SectionIntro from "@/components/SectionIntro";
import { Translation } from "@/lib/translations";

export default function Why({ t }: { t: Translation }) {
  return (
    <section className="section-shell">
      <div className="grid gap-8 rounded-[2rem] border border-black/15 bg-white/78 p-6 shadow-ink backdrop-blur dark:border-white/15 dark:bg-white/[0.08] md:grid-cols-[0.85fr_1.15fr] md:p-10">
        <SectionIntro eyebrow={t.why.eyebrow} title={t.why.title} subtitle={t.why.subtitle} />
        <div className="grid gap-3 sm:grid-cols-2">
          {t.why.items.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="flex items-center gap-3 rounded-2xl border border-black/10 bg-stone-50/80 p-4 dark:border-white/10 dark:bg-white/[0.08]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-black dark:bg-white" />
              <span className="text-sm font-black text-black dark:text-white">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
