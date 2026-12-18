import Link from "next/link";
import { getBooks } from "@/lib/catalog";
import { websites } from "@/lib/projects";
import { BookCard } from "@/components/BookCard";

const startPaths = [
  { href: "/books?subject=Faith%20%26%20Family", label: "Faith & family", detail: "Devotionals, household systems, and Christian living." },
  { href: "https://gtplaybook.com", label: "Independent dealers", detail: "Books, free tools, and direct help from the store." },
  { href: "https://vols4vets.com", label: "Veterans", detail: "Practical starting points and the Vols4Vets project." },
  { href: "https://smokyinsider.com", label: "Smokies planning", detail: "Build a day around traffic, towns, food, and backups." }
];

export default async function HomePage() {
  const books = await getBooks();
  const featured = books.filter((book) => book.featured && book.status === "Available Now").slice(0, 3);

  return (
    <>
      <section className="hero hero-home">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Mason Torres · House of Torres Publishers</p>
            <h1>I’m Mason Torres. Find the book or project that fits.</h1>
            <p className="lead">
              I’m an author, husband, and father. I write about faith, family, and building a business. Through House of Torres Publishers, I also help my family bring their books to readers.
            </p>
            <div className="actions">
              <Link className="button button-primary" href="/books">Browse books</Link>
              <Link className="button button-secondary" href="/about">About Mason</Link>
            </div>
          </div>
          <nav className="hero-panel start-paths" aria-label="Explore books and projects by topic">
            {startPaths.map((path) => (
              path.href.startsWith("http") ? (
                <a key={path.label} href={path.href} target="_blank" rel="noreferrer">
                  <strong>{path.label}</strong>
                  <span>{path.detail}</span>
                </a>
              ) : (
                <Link key={path.label} href={path.href}>
                  <strong>{path.label}</strong>
                  <span>{path.detail}</span>
                </Link>
              )
            ))}
          </nav>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Published catalog</p>
            <h2>Featured books</h2>
          </div>
          <Link className="text-link" href="/books">Browse all books</Link>
        </div>
        <div className="book-grid">
          {featured.map((book) => <BookCard key={book.slug} book={book} />)}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Connected work</p>
            <h2>Websites</h2>
          </div>
          <Link className="text-link" href="/websites">See all websites</Link>
        </div>
        <div className="website-grid">
          {websites.map((site) => (
            <a className="website-card" href={site.url} target="_blank" rel="noreferrer" key={site.url}>
              <span>{site.label}</span>
              <h3>{site.name}</h3>
              <p>{site.description}</p>
              <strong>Visit site →</strong>
            </a>
          ))}
        </div>
      </section>

      <section className="section family-band">
        <div className="shell family-band-inner">
          <div>
            <p className="eyebrow">Family publishing</p>
            <h2>The work is bigger than one author.</h2>
            <p className="lead compact">McGree Kids, McKenzie's Books, Amalia's Books, Callista Fiction, Abel Fiction, and other family projects have their own place in the larger publishing work.</p>
          </div>
          <Link className="button button-primary" href="/projects#family-publishing">See family projects</Link>
        </div>
      </section>
    </>
  );
}
