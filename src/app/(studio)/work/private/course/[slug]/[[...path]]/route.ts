export const dynamic = "force-dynamic";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { COURSES, getAccess } from "@/lib/private-portfolio";

/**
 * Serves one course's published HTML5 files from private-courses/<slug>/ (kept
 * outside public/, so there is no direct URL). Every request needs a live
 * access code. HTML gets a small guard script injected: no right-click, no
 * selection, no save or print shortcuts.
 */
const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

const GUARD = `<style>*{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}img,video{-webkit-user-drag:none}@media print{body{display:none}}</style><script>(function(){var s=function(e){e.preventDefault()};["contextmenu","dragstart","selectstart","copy","cut"].forEach(function(n){document.addEventListener(n,s)});document.addEventListener("keydown",function(e){var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&"spuca".indexOf(k)>-1)e.preventDefault()})})();</script>`;

const HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive, noimageindex",
  "Content-Disposition": "inline",
  "X-Frame-Options": "SAMEORIGIN",
};

export async function GET(_req: NextRequest, { params }: { params: { slug: string; path?: string[] } }) {
  const deny = () => new NextResponse("Not available", { status: 404, headers: HEADERS });
  if (!COURSES.some((c) => c.slug === params.slug)) return deny();
  if (!(await getAccess())) return new NextResponse("Access code needed", { status: 401, headers: HEADERS });

  const root = path.join(process.cwd(), "private-courses", params.slug);
  const rel = (params.path?.length ? params.path : ["index.html"]).join("/");
  const file = path.normalize(path.join(root, rel));
  if (!file.startsWith(root + path.sep)) return deny();

  const type = TYPES[path.extname(file).toLowerCase()];
  if (!type) return deny();

  try {
    const buf = await readFile(file);
    if (type.startsWith("text/html")) {
      const html = buf.toString("utf8");
      const out = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, `${GUARD}</head>`) : GUARD + html;
      return new NextResponse(out, { headers: { ...HEADERS, "Content-Type": type } });
    }
    return new NextResponse(buf, { headers: { ...HEADERS, "Content-Type": type } });
  } catch {
    return deny();
  }
}
