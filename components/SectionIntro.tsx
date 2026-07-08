import { ReactNode } from "react";

export default function SectionIntro({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: ReactNode }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">{eyebrow}</p>
      <h2 className="text-3xl font-black leading-tight tracking-normal text-black dark:text-white sm:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-4 text-base leading-7 text-zinc-700 dark:text-zinc-300">{subtitle}</p> : null}
    </div>
  );
}
