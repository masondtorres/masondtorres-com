const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.masondtorres.com" }],
        destination: "https://masondtorres.com/:path*",
        permanent: true
      },
      // Real-estate resources and older language homes are paused, not deleted.
      { source: "/de/sevierville-duplex-checklist", destination: "/sevierville-duplex-checklist", permanent: false },
      { source: "/pt-br/sevierville-duplex-checklist", destination: "/sevierville-duplex-checklist", permanent: false },
      { source: "/fr/sevierville-duplex-checklist", destination: "/sevierville-duplex-checklist", permanent: false },
      { source: "/de", destination: "/", permanent: false },
      { source: "/pt-br", destination: "/", permanent: false },
      { source: "/fr", destination: "/", permanent: false },
      { source: "/investor-share", destination: "/opengraph-image", permanent: false },
      { source: "/books", destination: "https://towersbooks.com/books", permanent: true },
      { source: "/books/:slug", destination: "https://towersbooks.com/books/:slug", permanent: true },
      { source: "/projects", destination: "https://towersbooks.com/projects", permanent: true },
      { source: "/resources", destination: "https://towersbooks.com/resources", permanent: true },
      { source: "/about", destination: "https://towersbooks.com/authors/mason-torres", permanent: true }
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders
      }
    ];
  }
};

export default nextConfig;
