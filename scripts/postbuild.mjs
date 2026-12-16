// GitHub Pages: create a copy of index.html for every page so that
// opening a page URL directly (or reloading it) works and returns 200.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const outDir = "out";
const routes = [
  "privacy",
  "terms",
  "prosku",
  "prosku-offer",
  "services/pro-estate",
  "services/marketing-quest",
  "services/enghouse",
  "services/prodesign",
  "services/pro-online",
];

// Pages shared only by direct link (e.g. sales emails): keep them out of search results.
const noindex = new Set(["prosku-offer"]);

const SITE = "https://ubipro.net";
const index = join(outDir, "index.html");
const html = readFileSync(index, "utf8");

// Per-page title and description, read from src/seo/routes.ts so that search
// engines see the right text before any JavaScript runs.
const seoSrc = readFileSync("src/seo/routes.ts", "utf8");
const seo = {};
for (const m of seoSrc.matchAll(/path:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*description:\s*"([^"]+)"/g)) {
  seo[m[1].replace(/^\//, "")] = { title: m[2], description: m[3] };
}
const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function withSeo(page, meta) {
  if (!meta) return page;
  const t = esc(meta.title);
  const d = esc(meta.description);
  return page
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${d}$2`);
}
for (const route of routes) {
  // "privacy" -> out/privacy.html (GitHub Pages serves it at /privacy)
  const file = join(outDir, `${route}.html`);
  mkdirSync(dirname(file), { recursive: true });
  // Each page points search engines to its own URL (not the top page).
  const pageUrl = `${SITE}/${route}`;
  let pageHtml = withSeo(html, seo[route])
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${pageUrl}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${pageUrl}$2`);
  if (noindex.has(route)) {
    pageHtml = pageHtml.replace("</head>", `  <meta name="robots" content="noindex, follow">\n  </head>`);
  }
  if (!seo[route]) console.warn(`postbuild: no SEO entry for ${route}`);
  writeFileSync(file, pageHtml);
}
// Moved pages: a small HTML that sends visitors and search engines to the new URL.
const redirects = { "services/prosku": "prosku" };
for (const [from, to] of Object.entries(redirects)) {
  const file = join(outDir, `${from}.html`);
  mkdirSync(dirname(file), { recursive: true });
  const target = `${SITE}/${to}`;
  writeFileSync(
    file,
    `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>Redirecting…</title>` +
      `<link rel="canonical" href="${target}"><meta name="robots" content="noindex">` +
      `<meta http-equiv="refresh" content="0; url=/${to}"></head>` +
      `<body><a href="/${to}">${target}</a></body></html>`
  );
}
// Unknown URLs fall back to the app, which shows its own "not found" page.
copyFileSync(index, join(outDir, "404.html"));
console.log(`postbuild: created ${routes.length} page copies, ${Object.keys(redirects).length} redirects + 404.html`);
