"use client";

import { motion } from "framer-motion";
import SectionIntro from "@/components/SectionIntro";
import { Translation } from "@/lib/translations";

const glyphs = ["//", "()", "[]", "++", "->", "<>", "**"];

export default function Services({ t }: { t: Translation }) {
  return (
    <section id="services" className="section-shell">
      <SectionIntro eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map(([title, description], index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.04 }}
            whileHover={{ y: -6 }}
            className="ink-card group min-h-[218px] rounded-3xl p-6 transition"
          >
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-black/20 bg-white font-mono text-sm font-black transition group-hover:bg-black group-hover:text-white dark:border-white/20 dark:bg-white/10 dark:group-hover:bg-white dark:group-hover:text-black">
              {glyphs[index]}
            </div>
            <h3 className="text-xl font-black tracking-normal text-black dark:text-white">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
