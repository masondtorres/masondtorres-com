import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, hrefs, languageTags, languages } from "@/lib/locales";
import { featuredProjects, websites } from "@/lib/projects";
import { getBooks } from "@/lib/catalog";
import { BookCard } from "@/components/BookCard";

export const dynamicParams = false;
export function generateStaticParams() { return ["es","de","pt-br"].map(locale => ({locale})); }
export async function generateMetadata({params}) {
  const { locale } = await params;
  if (!Object.hasOwn(locales, locale) || locale === "en") notFound();
  const d = locales[locale];
  return { title: d.title, description: d.lead, alternates: {canonical: hrefs[locale], languages},
    openGraph: { title: d.title, description: d.lead, url: hrefs[locale],
      locale: {es:"es_ES",de:"de_DE","pt-br":"pt_BR"}[locale], images: ["/opengraph-image"] },
    twitter: { title: d.title, description: d.lead, images: ["/opengraph-image"] } };
}
export default async function LocalizedHome({ params }) {
  const { locale } = await params;
  if (!Object.hasOwn(locales, locale) || locale === "en") notFound();
  const d = locales[locale];
  const featured = (await getBooks()).filter((book) => book.featured && book.status === "Available Now").slice(0, 3);
  const targets = ["/books?subject=Faith%20%26%20Family","https://gtplaybook.com","https://vols4vets.com","https://smokyinsider.com"];
  return <div lang={languageTags[locale]} className="locale-content">
    <section className="hero hero-home"><div className="shell hero-grid">
      <div><p className="eyebrow">Mason Torres · House of Torres Publishers</p><h1>{d.intro}</h1><p className="lead">{d.lead}</p>
      <div className="actions"><a className="button button-primary" href="#books">{d.section[0]}</a><a className="button button-secondary" href="#projects">{d.nav[1]}</a></div></div>
      <nav className="hero-panel start-paths" aria-label={d.section[3]}>{d.paths.map(([label,desc], i) => <a key={label} href={targets[i]}><strong>{label}</strong><span>{desc}</span></a>)}</nav>
    </div></section>
    <section id="books" className="section shell"><h2>{d.section[0]}</h2><p>{d.books}</p><p><Link className="text-link" href="/books">{d.openBooks}</Link></p>
      <div className="book-grid" lang="en">{featured.map(book => <BookCard key={book.slug} book={book} />)}</div>
    </section>
    <section id="projects" className="section section-contrast"><div className="shell"><h2>{d.section[1]}</h2>
    <div className="project-grid project-grid-page">{featuredProjects.slice(0,3).map((project,i) => <article key={project.slug} className="project-card"><h3 lang="en">{project.name}</h3><p>{d.projects[i]}</p></article>)}</div>
    <p><Link className="text-link" href="/projects">{d.openProjects}</Link></p></div></section>
    <section id="websites" className="section shell"><h2>{d.section[2]}</h2><div className="website-grid locale-card-grid">
    {websites.map((site,i) => <a className="website-card" key={site.url} href={site.url}><span>{site.label}</span><h3>{site.name}</h3><p>{d.sites[i]}</p><strong>{d.visit} →</strong></a>)}</div></section>
    <section id="resources" className="section section-contrast"><div className="shell"><h2>{d.section[3]}</h2><ul className="locale-resources">{d.paths.map(([label,desc],i) => <li key={label}><a href={targets[i]} className="text-link">{label}</a><p>{desc}</p></li>)}</ul><Link className="text-link" href="/resources">{d.openResources}</Link></div></section>
    <section id="about" className="section shell"><h2>{d.section[4]}</h2><p>{d.family}</p></section>
    <section id="contact" className="section section-contrast"><div className="shell"><h2>{d.section[5]}</h2><p>{d.contact} <a href="mailto:masondtorres@duck.com">masondtorres@duck.com</a>.</p><p className="locale-note">{d.notice}</p></div></section>
  </div>;
}
