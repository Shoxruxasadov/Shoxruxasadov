import type { Locale } from "@/lib/i18n";
import { en, type Dict } from "./en";
import { uz } from "./uz";
import { ru } from "./ru";

export type { Dict };

const dictionaries: Record<Locale, Dict> = { en, uz, ru };

export const getDictionary = (lang: Locale): Dict => dictionaries[lang];
