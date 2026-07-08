"use client";

import { motion } from "framer-motion";
import { Translation } from "@/lib/translations";

const contactRows = [
  {
    label: "emailLabel",
    value: "esc.lab.org@gmail.com",
    href: "mailto:esc.lab.org@gmail.com",
    external: false
  },
  {
    label: "founderLabel",
    value: "@Michael_Zernov",
    href: "https://web.telegram.org/k/#@Michael_Zernov",
    external: true
  },
  {
    label: "telegramChannelLabel",
    value: "t.me/Esc_Lab",
    href: "https://t.me/Esc_Lab",
    external: true
  },
  {
    label: "instagramLabel",
    value: "@michael_zernovv",
    href: "https://www.instagram.com/michael_zernovv/",
    external: true
  }
] as const;

export default function Contact({ t }: { t: Translation }) {
  const buttons = [
    {
      label: t.contact.writeTelegram,
      href: "https://web.telegram.org/k/#@Michael_Zernov",
      primary: true
    },
    {
      label: t.contact.emailUs,
      href: "mailto:esc.lab.org@gmail.com",
      primary: false
    },
    {
      label: t.contact.instagramLabel,
      href: "https://www.instagram.com/michael_zernovv/",
      primary: false
    }
  ];

  return (
    <section id="contact" className="section-shell">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="glass-panel grid gap-6 rounded-2xl p-4 sm:gap-8 sm:rounded-[2rem] sm:p-8 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="flex min-w-0 flex-col justify-between gap-6 sm:gap-8">
          <div>
            <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400 sm:mb-3 sm:text-xs">{t.contact.eyebrow}</p>
            <h2 className="text-2xl font-black leading-tight tracking-normal text-black dark:text-white sm:text-5xl">{t.contact.title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-700 dark:text-zinc-300 sm:mt-4 sm:text-base sm:leading-7">{t.contact.subtitle}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {buttons.map((button) => (
              <a
                key={button.href}
                href={button.href}
                target={button.href.startsWith("http") ? "_blank" : undefined}
                rel={button.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={
                  button.primary
                    ? "rounded-full bg-black px-5 py-3 text-center text-sm font-black text-white transition hover:-translate-y-0.5 hover:shadow-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:bg-white dark:text-black dark:focus-visible:ring-white/25 sm:w-auto"
                    : "rounded-full border border-black/20 bg-white/70 px-5 py-3 text-center text-sm font-black text-black transition hover:-translate-y-0.5 hover:border-black/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/15 dark:focus-visible:ring-white/25 sm:w-auto"
                }
              >
                {button.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid min-w-0 gap-3 sm:gap-4">
          <div className="grid gap-3">
            {contactRows.map((row) => (
              <a
                key={row.href}
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noopener noreferrer" : undefined}
                className="group flex min-w-0 flex-col gap-1 rounded-2xl border border-black/10 bg-white/60 px-4 py-3.5 text-sm font-bold text-zinc-700 transition hover:-translate-y-0.5 hover:border-black/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:border-white/10 dark:bg-black/35 dark:text-zinc-300 dark:hover:border-white/30 dark:hover:bg-white/10 dark:focus-visible:ring-white/25 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-4"
              >
                <span className="text-zinc-500 dark:text-zinc-400">{t.contact[row.label]}</span>
                <span className="break-all text-black group-hover:underline dark:text-white sm:text-right">{row.value}</span>
              </a>
            ))}
          </div>

          <a
            href="https://t.me/Esc_Lab"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-black/15 bg-white/70 p-4 text-black shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/35 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:border-white/15 dark:bg-neutral-950/72 dark:text-white dark:hover:border-white/35 dark:hover:bg-neutral-900/80 dark:focus-visible:ring-white/25 sm:rounded-3xl sm:p-5"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400">{t.contact.telegramChannelLabel}</p>
            <h3 className="mt-2 text-xl font-black text-black dark:text-white">{t.contact.channelTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{t.contact.channelText}</p>
            <span className="mt-4 inline-flex rounded-full border border-black/20 px-4 py-2 text-xs font-black text-black transition group-hover:border-black/40 dark:border-white/20 dark:text-white">
              {t.contact.channelButton}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
