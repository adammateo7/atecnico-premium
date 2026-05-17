"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/lib/i18n/config";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  const switchPath = (target: Locale) => {
    const segments = pathname.split("/");
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  };

  return (
    <div className="flex items-center gap-1 rounded-full border border-aluminum-400/20 p-1">
      {locales.map((loc) => (
        <Link
          key={loc}
          href={switchPath(loc)}
          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition-all ${
            loc === locale
              ? "bg-olive-700 text-white"
              : "text-aluminum-500 hover:text-aluminum-200"
          }`}
          title={localeNames[loc]}
        >
          {loc}
        </Link>
      ))}
    </div>
  );
}
