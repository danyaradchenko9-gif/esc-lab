import { ReactNode } from "react";

export default function SectionIntro({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: ReactNode }) {
  return (
    <div className="mb-7 max-w-3xl sm:mb-10">
      <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400 sm:mb-3 sm:text-xs">{eyebrow}</p>
      <h2 className="text-2xl font-black leading-tight tracking-normal text-black dark:text-white sm:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300 sm:mt-4 sm:text-base sm:leading-7">{subtitle}</p> : null}
    </div>
  );
}
