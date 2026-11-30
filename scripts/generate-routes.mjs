import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const offerings = JSON.parse(
  fs.readFileSync(path.join(rootDir, "data", "offerings.json"), "utf8")
);

function detailHtml(offering) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="">
  <title>${offering.title} | Expert Packaging Factory LLC</title>
  <link rel="icon" type="image/svg+xml" href="/assets/images/logo.svg">
  <link rel="stylesheet" href="/assets/css/styles.css">
</head>
<body data-page="detail" data-slug="${offering.slug}">
  <div data-component="header"></div>
  <main id="page-content"></main>
  <div data-component="global-cta"></div>
  <div data-component="footer"></div>
  <script src="/assets/js/app.js" defer></script>
</body>
</html>
`;
}

function writeCleanRoute(routePath, html) {
  const rel = routePath.replace(/^\/+/, "");
  const outDir = path.join(rootDir, rel);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
}

for (const offering of offerings) {
  writeCleanRoute(offering.route, detailHtml(offering));
}

// Ensure directory index routes work on static servers for top-level clean URLs
const topPages = [
  { route: "/about-us", file: "about-us.html" },
  { route: "/services", file: "services.html" },
  { route: "/contact", file: "contact.html" }
];

for (const page of topPages) {
  const html = fs.readFileSync(path.join(rootDir, page.file), "utf8");
  writeCleanRoute(page.route, html);
}

console.log(`Generated ${offerings.length} offering routes and ${topPages.length} top-level clean routes.`);
