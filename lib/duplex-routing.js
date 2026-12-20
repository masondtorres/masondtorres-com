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
  en:"Duplex checklist", es:"Lista para dúplex", de:"Checkliste für Zweifamilienhäuser",
  "pt-br":"Checklist para imóvel de duas unidades", fr:"Liste de vérification pour un duplex"
};
