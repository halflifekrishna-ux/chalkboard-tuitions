/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  experimental: {
    // Studio share images read these from disk (src/lib/studio-og.tsx). They
    // are prerendered at build time, but if one ever renders on demand the
    // function needs the files bundled with it.
    outputFileTracingIncludes: {
      "/learning-studio/**": ["./src/assets/fonts/**", "./public/studio-emblem.png"],
      // Private courses live outside public/ and are read from disk by the route.
      "/work/private/**": ["./private-courses/**"],
    },
    serverActions: {
      // photo (5 MB) and document (10 MB) uploads go through Server Actions
      bodySizeLimit: "12mb",
    },
  },
  // Google still lists the old vercel.app copies of the public pages. A 308 on
  // that one host retires them faster than canonicals alone. Only the exact
  // production alias — preview deployments keep working — and never /admin or
  // /api, so existing OS sessions and auth callbacks are untouched.
  //
  // The vercel.app homepage is deliberately NOT redirected: Search Console
  // verifies that host's URL-prefix property by reading the
  // google-site-verification tag on its homepage, and keeps re-checking it.
  // Its canonical already points at www, so it stays out of results anyway.
  async redirects() {
    const has = [{ type: "host", value: "chalkboard-tuitions.vercel.app" }];
    const destination = "https://www.chalkboardlearning.in";
    return [
      { source: "/:path((?!admin|api|_next).+)", has, destination: `${destination}/:path`, permanent: true },
      // Short link for outreach emails: /work?ref=<lead-slug> keeps its query.
      { source: "/work", destination: "/learning-studio/work#lessons", permanent: false },
    ];
  },
  // The sample lessons are one self-contained static page (its own styles and
  // script), served from public/ under a clean URL.
  async rewrites() {
    return [{ source: "/learning-studio/work/lessons", destination: "/learning-studio/sample-lessons.html" }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // The sample lessons are framed by /learning-studio/work (LessonPlayer),
      // so this one file may be framed by our own origin. Later rules win.
      {
        source: "/learning-studio/sample-lessons.html",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      // Private portfolio: never indexed. The course frame is same-origin only.
      {
        source: "/work/private/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
      {
        source: "/work/private/course/:path*",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
    ];
  },
};

export default nextConfig;
