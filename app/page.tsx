"use client";

import { useEffect, useMemo, useState } from "react";
import AnimatedBackground from "@/components/AnimatedBackground";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Why from "@/components/Why";
import { Language, translations } from "@/lib/translations";

type Theme = "light" | "dark";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("esc-lab-language") as Language | null;
    if (saved && saved in translations) {
      setLanguage(saved);
    }

    const savedTheme = window.localStorage.getItem("esc-lab-theme") as Theme | null;
    setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    window.localStorage.setItem("esc-lab-language", language);
    document.documentElement.lang = language;
  }, [language, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    window.localStorage.setItem("esc-lab-theme", theme);
  }, [mounted, theme]);

  const t = useMemo(() => translations[language], [language]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-stone-50 text-zinc-950 transition-colors duration-500 dark:bg-black dark:text-stone-100">
      <AnimatedBackground />
      <div className="relative z-10">
        <Header language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} mounted={mounted} t={t} />
        <Hero t={t} />
        <Services t={t} />
        <Process t={t} />
        <Projects t={t} />
        <Why t={t} />
        <Contact t={t} />
        <Footer t={t} />
      </div>
    </main>
  );
}
