"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > lastY.current && y > 120);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: `#servicios`, label: dict.nav.services },
    { href: `#proyectos`, label: dict.nav.projects },
    { href: `#galeria`, label: dict.nav.gallery },
    { href: `#zonas`, label: dict.nav.zones },
    { href: `/${locale}/reservar`, label: dict.nav.booking },
    { href: `#contacto`, label: dict.nav.contact },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -120 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[100] px-4 pt-4 md:px-6 md:pt-5"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-700 md:px-6 md:py-3 ${
          scrolled ? "glass-ultra shadow-[0_8px_48px_rgba(0,0,0,0.5)]" : "glass-panel"
        }`}
      >
        <Link href={`/${locale}`} className="group flex shrink-0 items-center gap-2.5 md:gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full metallic-border text-xs font-semibold text-aluminum-100 md:h-10 md:w-10 md:text-sm">
            AT
          </span>
          <span className="hidden font-[family-name:var(--font-cormorant)] text-lg tracking-[0.2em] text-aluminum-100 transition-colors group-hover:text-olive-500 sm:inline md:text-xl">
            ATÉCNICO
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-aluminum-400 transition-all hover:bg-white/5 hover:text-aluminum-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher locale={locale} />
          <Link href={`/${locale}/reservar`} className="btn-primary !px-5 !py-2.5 !text-[10px]">
            {dict.nav.cta}
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-aluminum-200 transition-colors hover:bg-white/10 xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="glass-ultra mx-auto mt-3 max-w-6xl overflow-hidden rounded-3xl xl:hidden"
          >
            <nav className="flex flex-col p-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-5 py-4 text-sm uppercase tracking-widest text-aluminum-300 transition-colors hover:bg-white/5 hover:text-aluminum-100"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex items-center justify-between border-t border-white/5 px-2 pt-4">
                <LanguageSwitcher locale={locale} />
                <Link
                  href={`/${locale}/reservar`}
                  className="btn-primary text-[10px]"
                  onClick={() => setOpen(false)}
                >
                  {dict.nav.cta}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
