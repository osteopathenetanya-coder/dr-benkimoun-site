import type { Locale } from "@/i18n/routing";

/** Builds the locale-aware booking link to the doctor's existing Olamkal profile. */
export function getOlamkalUrl(locale: Locale): string {
  return `https://olamkal.com/${locale}/pro/general_practitioner-mayer-benkimoun`;
}
