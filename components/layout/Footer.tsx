import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-aluminum-400/10 bg-black-soft">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-cormorant)] text-2xl tracking-[0.25em] text-aluminum-100">
              ATÉCNICO
            </p>
            <p className="mt-4 max-w-sm text-sm text-aluminum-500">
              {dict.footer.tagline}
            </p>
          </div>
          <div className="flex gap-16">
            <div>
              <p className="eyebrow mb-4">atecnico.net</p>
              <ul className="space-y-2 text-sm text-aluminum-400">
                <li>
                  <Link href={`/${locale}#servicios`} className="hover:text-aluminum-100">
                    {dict.nav.services}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/reservar`} className="hover:text-aluminum-100">
                    {dict.nav.booking}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}#contacto`} className="hover:text-aluminum-100">
                    {dict.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Legal</p>
              <ul className="space-y-2 text-sm text-aluminum-400">
                <li>{dict.footer.legal}</li>
                <li>{dict.footer.privacy}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-aluminum-400/10 pt-8 text-xs text-aluminum-500 md:flex-row">
          <p>© {new Date().getFullYear()} ATécnico. {dict.footer.rights}</p>
          <p className="metallic-text font-medium tracking-widest">PREMIUM ENGINEERING</p>
        </div>
      </div>
    </footer>
  );
}
