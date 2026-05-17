import type { Locale } from "./config";
import type { Dictionary } from "./types";
import { dictionary as en } from "./dictionaries/en";
import { dictionary as es } from "./dictionaries/es";
import { dictionary as pl } from "./dictionaries/pl";

const dictionaries: Record<Locale, Dictionary> = { es, en, pl };

export type { Dictionary };

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale];
}
