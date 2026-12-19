import { getBooks } from "@/lib/catalog";
import { languages, hrefs } from "@/lib/locales";
const base = "https://masondtorres.com";

export default async function sitemap() {
  const books = await getBooks();
  const fixed = ["/books", "/projects", "/websites", "/resources", "/about", "/contact", "/privacy"];
  const alternates = {languages: Object.fromEntries(Object.entries(languages).map(([lang,path]) => [lang,new URL(path,base).href]))};
  return [
    ...Object.values(hrefs).map((path) => ({url: new URL(path,base).href, alternates})),
    ...fixed.map(path => ({url: base + path})),
    ...books.map(book => ({url: `${base}/books/${book.slug}`}))
  ];
}
