import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const port = Number(process.env.PORT || 3000);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon"
};

function buildRedirectMap() {
  const map = new Map();
  const offerings = JSON.parse(
    fs.readFileSync(path.join(rootDir, "data", "offerings.json"), "utf8")
  );
  const seo = JSON.parse(
    fs.readFileSync(path.join(rootDir, "data", "seo.json"), "utf8")
  );

  for (const off of offerings) {
    if (Array.isArray(off.legacyRedirects)) {
      for (const legacy of off.legacyRedirects) {
        map.set(legacy, off.route);
      }
    }
  }
  if (Array.isArray(seo.legacyRouteRedirects)) {
    for (const rule of seo.legacyRouteRedirects) {
      map.set(rule.from, rule.to);
    }
  }
  return map;
}

const redirectMap = buildRedirectMap();

function resolveFile(urlPath) {
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  const fullPath = path.join(rootDir, safePath);

  if (!fullPath.startsWith(rootDir)) {
    return null;
  }

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    return fullPath;
  }

  const indexCandidate = path.join(fullPath, "index.html");
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
    return indexCandidate;
  }

  const htmlCandidate = `${fullPath}.html`;
  if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
    return htmlCandidate;
  }

  return null;
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", `http://localhost:${port}`);
  const pathname = reqUrl.pathname;

  if (redirectMap.has(pathname)) {
    const target = redirectMap.get(pathname);
    res.writeHead(301, { Location: target + reqUrl.search });
    res.end();
    return;
  }

  const filePath = resolveFile(pathname === "/" ? "/index.html" : pathname);
  const targetFile =
    filePath || (!path.extname(pathname) ? path.join(rootDir, "index.html") : null);

  if (!targetFile) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(targetFile).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream"
  });
  fs.createReadStream(targetFile).pipe(res);
});

server.listen(port, () => {
  console.log(`Expert Packaging server running at http://localhost:${port}`);
});
