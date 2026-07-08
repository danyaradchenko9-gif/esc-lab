"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Translation } from "@/lib/translations";

export default function Hero({ t }: { t: Translation }) {
  return (
    <section className="section-shell grid min-h-0 items-center gap-8 pt-8 sm:pt-12 md:min-h-[calc(100vh-80px)] md:grid-cols-[1.08fr_0.92fr] md:gap-12 md:pt-16">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }} className="min-w-0">
        <div className="mb-4 flex items-center gap-3 md:hidden">
          <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-black/15 bg-white shadow-sm dark:border-white/15">
            <Image src="/assets/esclab-logo.png" alt="Esc. Lab ink eye logo" fill sizes="64px" className="object-cover dark:invert" priority />
          </span>
          <div className="min-w-0">
            <p className="text-lg font-black leading-tight text-black dark:text-white">Esc. Lab</p>
            <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400">{t.hero.eyebrow}</p>
          </div>
        </div>
        <p className="mb-3 hidden font-mono text-xs font-bold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400 md:mb-5 md:block">{t.hero.eyebrow}</p>
        <h1 className="max-w-4xl break-words text-[2.55rem] font-black leading-[0.96] tracking-normal text-black dark:text-white min-[390px]:text-[2.9rem] sm:text-6xl lg:text-7xl">
          {t.hero.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-700 dark:text-zinc-300 sm:text-lg sm:leading-8 md:mt-6">{t.hero.subtitle}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-9">
          <a href="#contact" className="rounded-full bg-black px-5 py-3.5 text-center text-sm font-black text-white transition hover:-translate-y-0.5 hover:shadow-ink dark:bg-white dark:text-black sm:px-6 sm:py-4">
            {t.hero.primary}
          </a>
          <a href="#services" className="rounded-full border border-black/20 bg-white/70 px-5 py-3.5 text-center text-sm font-black text-black transition hover:-translate-y-0.5 hover:border-black dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-white sm:px-6 sm:py-4">
            {t.hero.secondary}
          </a>
        </div>
        <a
          href="https://t.me/Esc_Lab"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block max-w-xl rounded-2xl border border-black/15 bg-white/75 p-4 text-black shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/35 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:border-white/15 dark:bg-neutral-950/75 dark:text-white dark:shadow-[0_18px_70px_rgba(0,0,0,0.34)] dark:hover:border-white/35 dark:hover:bg-neutral-900/80 dark:focus-visible:ring-white/25 sm:rounded-3xl md:mt-5"
          aria-label={t.hero.telegramTitle}
        >
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400">{t.hero.telegramEyebrow}</span>
          <span className="mt-2 block text-base font-black text-black dark:text-white">{t.hero.telegramTitle}</span>
          <span className="mt-1 block text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            {t.hero.telegramText}
          </span>
        </a>
        <div className="mt-5 grid gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 sm:grid-cols-3 sm:text-sm md:mt-10">
          {[t.hero.statOne, t.hero.statTwo, t.hero.statThree].map((item) => (
            <div key={item} className="rounded-full border border-black/10 bg-white/55 px-3 py-2 dark:border-white/10 dark:bg-white/[0.07] sm:rounded-none sm:border-y-0 sm:border-r-0 sm:bg-transparent sm:py-0 sm:pl-4 dark:sm:bg-transparent">
              {item}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.75, delay: 0.22 }}
        className="glass-panel relative mx-auto hidden aspect-square w-full max-w-[430px] overflow-hidden rounded-[2rem] p-5 md:block lg:max-w-[480px]"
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
