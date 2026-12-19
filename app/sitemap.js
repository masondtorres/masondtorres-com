import { getBooks } from "@/lib/catalog";

const base = "https://masondtorres.com";

export default async function sitemap() {
  const books = await getBooks();
  const fixed = ["", "/es", "/de", "/pt-br", "/fr", "/books", "/projects", "/websites", "/resources", "/about", "/contact", "/privacy"];
  return [
    ...fixed.map((path) => ({ url: `${base}${path}` })),
    ...books.map((book) => ({ url: `${base}/books/${book.slug}` }))
  ];
}
