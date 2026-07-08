import { Translation } from "@/lib/translations";

export default function Footer({ t }: { t: Translation }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-white/45 dark:border-white/10 dark:bg-black/20">
      <div className="mx-auto flex w-[min(1120px,calc(100%_-_24px))] flex-col gap-4 py-6 text-sm text-zinc-700 dark:text-zinc-300 sm:w-[min(1120px,calc(100%_-_32px))] sm:gap-5 sm:py-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-lg font-black text-black dark:text-white">Esc. Lab</p>
          <p className="mt-1">{t.footer.slogan}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 font-bold sm:gap-x-5">
          <a className="transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:hover:text-white dark:focus-visible:ring-white/25" href="mailto:esc.lab.org@gmail.com">
            {t.contact.emailLabel}
          </a>
          <a
            className="transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:hover:text-white dark:focus-visible:ring-white/25"
            href="https://web.telegram.org/k/#@Michael_Zernov"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.contact.founderLabel}
          </a>
          <a className="transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:hover:text-white dark:focus-visible:ring-white/25" href="https://t.me/Esc_Lab" target="_blank" rel="noopener noreferrer">
            {t.contact.telegramLabel}
          </a>
          <a className="transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 dark:hover:text-white dark:focus-visible:ring-white/25" href="https://www.instagram.com/michael_zernovv/" target="_blank" rel="noopener noreferrer">
            {t.contact.instagramLabel}
          </a>
        </div>
        <p>
          &copy; {year} Esc. Lab. {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
