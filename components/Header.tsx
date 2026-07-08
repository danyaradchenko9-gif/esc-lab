"use client";

import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";
import { motion } from "framer-motion";
import { Language, languages, Translation } from "@/lib/translations";

type Theme = "light" | "dark";

type HeaderProps = {
  language: Language;
  setLanguage: Dispatch<SetStateAction<Language>>;
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  mounted: boolean;
  t: Translation;
};

export default function Header({ language, setLanguage, theme, setTheme, mounted, t }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const links = [
    ["#services", t.nav.services],
    ["#process", t.nav.process],
    ["#projects", t.nav.projects],
    ["#contact", t.nav.contact]
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="sticky top-0 z-50 border-b border-black/10 bg-stone-50/78 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-neutral-950/72"
    >
      <nav className="mx-auto flex h-16 w-[min(1120px,calc(100%_-_24px))] items-center justify-between sm:h-20 sm:w-[min(1120px,calc(100%_-_32px))]">
        <a href="#" className="flex items-center gap-3" aria-label="Esc. Lab home">
          <span className="relative h-10 w-10 overflow-hidden rounded-full border border-black/20 bg-white dark:border-white/20 sm:h-11 sm:w-11">
            <Image src="/assets/esclab-logo.png" alt="Esc. Lab ink eye logo" fill sizes="44px" className="object-cover dark:invert" />
          </span>
          <span className="text-base font-black tracking-normal text-black dark:text-white sm:text-lg">Esc. Lab</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-sm font-semibold text-zinc-700 transition hover:text-black dark:text-zinc-300 dark:hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle theme={theme} setTheme={setTheme} mounted={mounted} />
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLanguage(item.code)}
              className={`h-9 min-w-10 rounded-full border px-3 text-xs font-bold transition ${
                language === item.code
                  ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-black/15 bg-white/70 text-zinc-700 hover:border-black/50 dark:border-white/15 dark:bg-white/10 dark:text-zinc-200 dark:hover:border-white/40"
              }`}
              aria-label={`Switch language to ${item.name}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} setTheme={setTheme} mounted={mounted} compact />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/75 text-black outline-none transition hover:border-black/35 hover:bg-white focus-visible:ring-2 focus-visible:ring-black/25 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:border-white/35 dark:hover:bg-white/[0.14] dark:focus-visible:ring-white/25"
            aria-label={t.nav.menu}
            aria-expanded={open}
          >
            <span className="grid gap-1.5">
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
            </span>
          </button>
        </div>
      </nav>

      {open ? (
        <div className="mx-auto mb-4 grid w-[min(100%_-_24px,1120px)] gap-3 rounded-2xl border border-black/10 bg-white/90 p-4 text-black shadow-ink backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-neutral-950/95 dark:text-white">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-bold text-zinc-800 transition hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:text-zinc-100 dark:hover:bg-white dark:hover:text-black dark:focus-visible:ring-white/25"
            >
              {label}
            </a>
          ))}
          <div className="flex flex-wrap gap-2 pt-2">
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLanguage(item.code)}
                className={`rounded-full border px-3 py-2 text-xs font-bold ${
                  language === item.code
                    ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-black/20 bg-white text-zinc-800 hover:border-black/40 dark:border-white/20 dark:bg-white/10 dark:text-zinc-100 dark:hover:border-white/40"
                }`}
                aria-label={`Switch language to ${item.name}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}

function ThemeToggle({
  theme,
  setTheme,
  mounted,
  compact = false
}: {
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  mounted: boolean;
  compact?: boolean;
}) {
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
      className={`${compact ? "h-8 w-[3.25rem]" : "h-8 w-14"} group relative flex items-center rounded-full border border-black/15 bg-white/70 p-1 text-black shadow-sm outline-none transition duration-300 hover:border-black/35 hover:bg-white focus-visible:ring-2 focus-visible:ring-black/25 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-white/35 dark:hover:bg-white/[0.14] dark:focus-visible:ring-white/25`}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      suppressHydrationWarning
    >
      <span className="absolute left-2 text-[10px] opacity-70 transition group-hover:opacity-100">
        <SunIcon />
      </span>
      <span className="absolute right-2 text-[10px] opacity-70 transition group-hover:opacity-100">
        <MoonIcon />
      </span>
      <motion.span
        className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_18px_rgba(0,0,0,0.20)] transition-colors dark:bg-white dark:text-black"
        animate={{ x: isDark ? (compact ? 20 : 22) : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      >
        {isDark ? <MoonIcon /> : <SunIcon />}
      </motion.span>
    </button>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.2 14.4A7.6 7.6 0 0 1 9.6 3.8 8.2 8.2 0 1 0 20.2 14.4Z" />
    </svg>
  );
}
