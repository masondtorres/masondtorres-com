const baseUrl = "https://masondtorres.com";
const defaultTitle = "Mason Torres | East Tennessee Real Estate";
const defaultDescription = "Mason Torres looks for rental property opportunities in Sevierville and nearby East Tennessee communities.";

export const baseMetadata = {
  metadataBase: new URL(baseUrl),
  verification: { google: "cB1v2RKXDbQJjfv-NAEf6RxDcOGo83OBLIaj8YHqPlg" },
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
      mainEntityOfPage: { "@id": `${baseUrl}/#page` }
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
      publisher: { "@id": `${baseUrl}/#person` }
    }
  ]
};

