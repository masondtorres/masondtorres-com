const baseUrl = "https://masondtorres.com";
const defaultTitle = "Mason Torres | Books, Projects & Resources";
const defaultDescription = "Books and connected sites from Mason Torres and House of Torres Publishers: faith and family, veterans, independent dealers, family publishing, and practical systems.";

export const baseMetadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: defaultTitle,
    template: "%s | Mason Torres"
  },
  description: defaultDescription,
  authors: [{ name: "Mason Torres" }],
  alternates: { canonical: baseUrl },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: baseUrl,
    siteName: "Mason Torres",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Mason Torres — Books, Projects & Resources"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/opengraph-image"]
  }
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: "Mason Torres",
      url: baseUrl,
      description: "Author, entrepreneur, operator and U.S. Air Force veteran.",
      mainEntityOfPage: { "@id": `${baseUrl}/about#profile` }
    },
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#org`,
      name: "House of Torres Publishers",
      url: baseUrl,
      founder: { "@id": `${baseUrl}/#person` }
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Mason Torres",
      description: defaultDescription,
      publisher: { "@id": `${baseUrl}/#org` }
    }
  ]
};

