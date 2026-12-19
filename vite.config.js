import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { applySeoHtml, PUBLIC_PAGES, siteOrigin, sitemapXml } from "./src/data/seo.js";
import { projects } from "./src/data/site.js";

function seoHtml() {
  let origin = siteOrigin();
  let outDir = "dist";
  return {
    name: "adamou-seo-html",
    configResolved(config) {
      origin = siteOrigin(config.env.VITE_SITE_URL);
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const url = ctx.originalUrl || ctx.path || "/";
        return applySeoHtml(html, url, origin);
      },
    },
    closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const shell = fs.readFileSync(indexPath, "utf8");
      const routes = [
        ...PUBLIC_PAGES.map((page) => page.path),
        ...projects.map((project) => `/projects/${project.slug}`),
      ];
      for (const route of routes) {
        const html = applySeoHtml(shell, route, origin);
        if (route === "/") {
          fs.writeFileSync(indexPath, html);
          continue;
        }
        const dir = path.join(outDir, route.slice(1));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
      if (origin) {
        fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemapXml(origin));
        fs.writeFileSync(
          path.join(outDir, "robots.txt"),
          `User-agent: *\nAllow: /\nDisallow: /login\nDisallow: /dashboard\n\nSitemap: ${origin}/sitemap.xml\n`,
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seoHtml()],
  server: {
    port: 5180,
    strictPort: false,
  },
});
