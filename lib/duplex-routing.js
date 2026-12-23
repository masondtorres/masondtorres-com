import { hrefs, languageTags } from "./locales";

export const guideSlug = "/sevierville-duplex-checklist";
export function guideHref(locale) {
  return (locale === "en" ? "" : hrefs[locale]) + guideSlug;
}
export const guideLanguages = {
  ...Object.fromEntries(Object.entries(languageTags).map(([id, tag]) => [tag, guideHref(id)])),
  "x-default": guideHref("en")
};

export const guideLabels = {
  "en": "Free property checklist",
  "es": "Lista gratuita para inmuebles",
  "de": "Kostenlose Immobilien-Checkliste",
  "pt-br": "Checklist gratuito de imóveis",
  "fr": "Liste de vérification gratuite"
};
