import { languages, hrefs } from "@/lib/locales";
const base = "https://masondtorres.com";

export default function sitemap() {
  const fixed = ["/websites", "/contact", "/privacy"];
  const alternates = {languages: Object.fromEntries(Object.entries(languages).map(([lang,path]) => [lang,new URL(path,base).href]))};
  return [...Object.values(hrefs).map(path => ({url:new URL(path,base).href,alternates})), ...fixed.map(path => ({url:base + path}))];
}
