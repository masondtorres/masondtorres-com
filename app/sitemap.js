import { languages, hrefs } from "@/lib/locales";
import {guideHref, guideLanguages} from "@/lib/duplex-routing";
const base = "https://masondtorres.com";

export default function sitemap() {
  const fixed = ["/websites", "/contact", "/privacy"];
  const alternates = {languages: Object.fromEntries(Object.entries(languages).map(([lang,path]) => [lang,new URL(path,base).href]))};
  const guideAlternates = {languages:Object.fromEntries(Object.entries(guideLanguages).map(([lang,path]) => [lang,new URL(path,base).href]))};
  return [...Object.keys(hrefs).map(locale=>({url:base+guideHref(locale),alternates:guideAlternates})), ...Object.values(hrefs).map(path => ({url:new URL(path,base).href,alternates})), ...fixed.map(path => ({url:base + path}))];
}
