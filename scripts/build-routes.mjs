// After `vite build`, write a real HTML file for every route with its own
// <title>, description, canonical and Open Graph tags, plus robots.txt and
// sitemap.xml. Vercel serves these static files before the SPA fallback,
// so crawlers and WhatsApp previews get correct metadata without running JS.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "..", "dist");
const SITE = "https://babydocamreen.com";

const { ROUTES: routes } = await import(
  new URL("../src/data/routes.js", import.meta.url).href
);
const site = await import(new URL("../src/data/site.js", import.meta.url).href);
const { HOME_QUESTIONS } = await import(new URL("../src/data/homeQuestions.js", import.meta.url).href);
const { TOPICS, topicFaq } = await import(new URL("../src/data/topics.js", import.meta.url).href);
const { PRICE_QUESTIONS } = await import(new URL("../src/data/vaccinePrices.js", import.meta.url).href);
const repo = join(here, "..");

// Real last-changed date for a page: route.updated, or the date of the newest
// git commit that touched its source files (route.sources) if that is later.
// Vercel builds from a shallow clone, where the oldest commit it holds looks as
// if it changed every file; such boundary commits are ignored, so a page that
// did not change keeps its real date (13 Dec 2026: before this every page
// carried the build date).
const shallow = (() => {
  try {
    const gitDir = execFileSync("git", ["rev-parse", "--git-dir"], {
      cwd: repo, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return new Set(readFileSync(join(repo, gitDir, "shallow"), "utf8").split(/\s+/).filter(Boolean));
  } catch {
    return new Set();
  }
})();
const lastChanged = (route) => {
  let best = /^\d{4}-\d{2}-\d{2}$/.test(route.updated || "") ? route.updated : null;
  if (!route.sources?.length) return best;
  try {
    const [hash, date] = execFileSync(
      "git",
      ["log", "-1", "--format=%H %cs", "--", ...route.sources],
      { cwd: repo, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim().split(" ");
    if (hash && !shallow.has(hash) && /^\d{4}-\d{2}-\d{2}$/.test(date || "") && (!best || date > best)) best = date;
  } catch {
    // no git in this build: keep route.updated
  }
  return best;
};

const urlFor = (path) => (path === "/" ? `${SITE}/` : `${SITE}${path}`);

// Per-page structured data: the page itself (WebPage, or MedicalWebPage on
// guides that name Dr. Amreen as medical reviewer) and a BreadcrumbList.
// The site-wide Physician, Book and WebSite nodes live in index.html; these
// point at them by @id.
const pageSchema = (route) => {
  const url = urlFor(route.path);
  const type = route.pageType || "WebPage";
  const page = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: route.title,
    description: route.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#physician` },
  };
  if (type === "MedicalWebPage") {
    page.reviewedBy = { "@id": `${SITE}/#physician` };
    page.audience = { "@type": "MedicalAudience", audienceType: "Patient" };
  }
  const graph = [page];
  const faq =
    route.path === "/"
      ? HOME_QUESTIONS
      : route.path === "/vaccine-prices"
        ? PRICE_QUESTIONS
        : topicFaq(route.path.slice(1));
  if (faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#questions`,
      isPartOf: { "@id": `${url}#webpage` },
      inLanguage: "en-IN",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  if (route.path !== "/") {
    page.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: route.crumb || route.title, item: url },
      ],
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    .replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
};

if (!existsSync(join(dist, "index.html"))) {
  console.error("build-routes: dist/index.html not found, did vite build run?");
  process.exit(1);
}

const shell = readFileSync(join(dist, "index.html"), "utf8");

// Each page's real content, rendered at build time by src/entry-server.jsx
// (built into dist-ssr by `vite build --ssr`). If that build is missing, or a
// page fails to render, the page ships as before (empty root, filled by the
// browser), so this can never break the site. 10 Oct 2026: before this, every
// page reached crawlers with no heading, text or links.
let render = null;
try {
  ({ render } = await import(new URL("../dist-ssr/entry-server.js", import.meta.url).href));
} catch (error) {
  console.warn(`build-routes: no server render (${error.message}); pages ship with an empty root`);
}
let rendered = 0;

const escape = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

let written = 0;

for (const route of routes) {
  const canonical = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;

  let html = shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escape(route.description)}" />`
    )
    .replace(
      /<link rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escape(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escape(route.description)}" />`
    )
    .replace(
      /<meta property="og:url"[^>]*>/,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /(<meta\s+property="og:image"\s+content=")[^"]*(")/,
      (all, a, b) => (route.ogImage ? `${a}${SITE}${route.ogImage}${b}` : all)
    )
    .replace("</head>", () => `    ${pageSchema(route)}\n  </head>`);

  let body = "";
  if (render) {
    try {
      body = await render(route.path);
      rendered += 1;
    } catch (error) {
      console.warn(`build-routes: could not render ${route.path}: ${error.message}`);
    }
  }
  if (body) html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);

  if (route.path === "/") {
    writeFileSync(join(dist, "index.html"), html);
  } else {
    const dir = join(dist, route.path.replace(/^\//, ""));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  }

  written += 1;
}

// Unknown URLs: Vercel serves 404.html with a real 404 status, and React
// Router renders the branded not-found page inside it. That beats a soft 404
// from an SPA catch-all rewrite, which Google treats as a duplicate page.
writeFileSync(
  join(dist, "404.html"),
  shell
    .replace(/<title>[\s\S]*?<\/title>/, "<title>Page not found | Dr. Amreen, Pediatrician</title>")
    .replace(
      /<meta\s+name="robots"[\s\S]*?\/>/,
      '<meta name="robots" content="noindex" />'
    )
);

writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((route) => {
      const lastmod = lastChanged(route);
      return `  <url>\n    <loc>${urlFor(route.path)}</loc>\n${
        lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""
      }  </url>`;
    })
    .join("\n")}\n</urlset>\n`
);

writeFileSync(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /enquiries\n\nSitemap: ${SITE}/sitemap.xml\n`
);

// llms.txt: a plain summary for AI answer engines, built from the same data
// files as the pages so it cannot drift from the site.
const { DOCTOR, CLINIC, OPD, BOOK, addressOneLine, HAS_PAEDIATRIC_INPATIENT } = site;
const pageLine = (path) => {
  const route = routes.find((r) => r.path === path);
  return route ? `- [${route.crumb || route.title}](${urlFor(path)}): ${route.description}` : null;
};
const llms = [
  `# ${DOCTOR.name}, ${DOCTOR.speciality}, Hyderabad`,
  "",
  `> ${DOCTOR.name} is a ${DOCTOR.speciality.toLowerCase()} (${DOCTOR.qualifications}) who sees children at ${CLINIC.name}, ${addressOneLine}, India. ${DOCTOR.registrationCouncil} registration ${DOCTOR.registration}.`,
  "",
  "## Key facts",
  `- Name: ${DOCTOR.name} (no surname is used)`,
  `- Speciality: ${DOCTOR.speciality}`,
  ...DOCTOR.degrees.map((d) => `- ${d.degree}: ${d.institution}`),
  `- Honour: ${DOCTOR.honour}`,
  `- Registration: ${DOCTOR.registrationCouncil}, ${DOCTOR.registration}`,
  `- Clinic: ${CLINIC.name}, ${addressOneLine}`,
  `- Phone: ${CLINIC.phone}`,
  `- OPD: ${OPD.days}, ${OPD.hours.replace(" – ", " to ")}. ${OPD.closed}.`,
  `- Consultation fee: Rs ${DOCTOR.consultationFee}`,
  `- Booking: ${urlFor("/appointment")}`,
  `- Book: ${BOOK.title}: ${BOOK.subtitle} (${BOOK.publisher}, ${BOOK.published}), ${BOOK.amazonUrl}`,
  ...(HAS_PAEDIATRIC_INPATIENT
    ? []
    : [
        `- ${CLINIC.name} does not run a paediatric inpatient ward or a paediatric emergency. For an emergency, parents should go to the nearest hospital emergency department.`,
      ]),
  "",
  "## Pages",
  ...["/", "/about", "/pediatric-care", "/appointment", "/contact", "/near-you", "/vaccine-prices"].map(pageLine),
  "",
  "## Guides for parents (medically reviewed by " + DOCTOR.name + ")",
  ...["/child-health", "/newborn-care", "/child-nutrition", "/vaccination-guide", "/growth-development", "/childhood-illnesses", "/new-mothers"].map(pageLine),
  "",
  "## One-question pages for parents (medically reviewed by " + DOCTOR.name + ")",
  ...Object.keys(TOPICS).map((key) => pageLine(`/${key}`)),
  "",
  "The guides are general information for parents and do not replace a consultation.",
  "",
]
  .filter((line) => line !== null)
  .join("\n");
writeFileSync(join(dist, "llms.txt"), llms);

console.log(`build-routes: wrote ${written} route pages (${rendered} with rendered content), sitemap.xml, robots.txt, llms.txt`);
