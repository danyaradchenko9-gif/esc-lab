"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Translation } from "@/lib/translations";

export default function Hero({ t }: { t: Translation }) {
  return (
    <section className="section-shell grid min-h-[calc(100vh-80px)] items-center gap-12 pt-16 md:grid-cols-[1.08fr_0.92fr]">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
        <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">{t.hero.eyebrow}</p>
        <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-normal text-black dark:text-white sm:text-6xl lg:text-7xl">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-700 dark:text-zinc-300 sm:text-lg">{t.hero.subtitle}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="rounded-full bg-black px-6 py-4 text-center text-sm font-black text-white transition hover:-translate-y-0.5 hover:shadow-ink dark:bg-white dark:text-black">
            {t.hero.primary}
          </a>
          <a href="#services" className="rounded-full border border-black/20 bg-white/70 px-6 py-4 text-center text-sm font-black text-black transition hover:-translate-y-0.5 hover:border-black dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-white">
            {t.hero.secondary}
          </a>
        </div>
        <a
          href="https://t.me/Esc_Lab"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 block max-w-xl rounded-3xl border border-black/15 bg-white/75 p-4 text-black shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/35 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:border-white/15 dark:bg-neutral-950/75 dark:text-white dark:shadow-[0_18px_70px_rgba(0,0,0,0.34)] dark:hover:border-white/35 dark:hover:bg-neutral-900/80 dark:focus-visible:ring-white/25"
          aria-label={t.hero.telegramTitle}
        >
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400">{t.hero.telegramEyebrow}</span>
          <span className="mt-2 block text-base font-black text-black dark:text-white">{t.hero.telegramTitle}</span>
          <span className="mt-1 block text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            {t.hero.telegramText}
          </span>
        </a>
        <div className="mt-10 grid gap-3 text-sm font-bold text-zinc-700 dark:text-zinc-300 sm:grid-cols-3">
          {[t.hero.statOne, t.hero.statTwo, t.hero.statThree].map((item) => (
            <div key={item} className="border-l border-black/25 pl-4 dark:border-white/25">
              {item}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.75, delay: 0.22 }}
        className="glass-panel relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-[2rem] p-5"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(0,0,0,0.12),transparent_24%),radial-gradient(circle_at_82%_72%,rgba(0,0,0,0.09),transparent_28%)] opacity-70 dark:bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.14),transparent_24%),radial-gradient(circle_at_82%_72%,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative flex h-full items-center justify-center rounded-[1.5rem] border border-black/15 bg-white/80 dark:border-white/15 dark:bg-black/35">
          <Image
            src="/assets/esclab-logo.png"
            alt="Esc. Lab logo with ink eyes"
            width={360}
            height={360}
            priority
            className="h-auto w-[84%] mix-blend-multiply dark:invert dark:mix-blend-screen"
          />
        </div>
      </motion.div>
    </section>
  );
}
