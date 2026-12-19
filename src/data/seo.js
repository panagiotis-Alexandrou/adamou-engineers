import { projects } from "./site";

export const SITE_NAME = "Adamou Engineers";
export const SITE_ORIGIN = "https://www.adamouengineers.com";

export function siteOrigin(fromEnv = "") {
  return String(fromEnv || SITE_ORIGIN).replace(/\/$/, "");
}

const PRIVATE = ["/login", "/dashboard"];

export const PUBLIC_PAGES = [
  {
    path: "/",
    title: "Ψύξη και μηχανολογικές εγκαταστάσεις στην Κύπρο",
    description:
      "Η Adamou Engineers δραστηριοποιείται στην Κύπρο εδώ και 35 χρόνια, στην επαγγελματική ψύξη και στις μηχανολογικές εγκαταστάσεις.",
  },
  {
    path: "/about",
    title: "Η Adamou Engineers στην Κύπρο",
    description:
      "35 χρόνια στην Κύπρο. Μετράμε τον χώρο, το προϊόν και το ωράριο, και η εγκατάσταση ακολουθεί. Η σχέση με τον πελάτη μένει μετά το έργο.",
  },
  {
    path: "/refrigeration",
    title: "Επαγγελματική ψύξη στην Κύπρο",
    description:
      "Ψυκτικοί θάλαμοι και εμπορική ψύξη για υπεραγορές, αρτοποιεία και ξενοδοχεία. Μελέτη, εγκατάσταση και service σε όλη την Κύπρο.",
  },
  {
    path: "/refrigeration/cold-rooms",
    title: "Ψυκτικοί θάλαμοι στην Κύπρο",
    description: "Σχεδιασμός και κατασκευή ψυκτικών θαλάμων συντήρησης και κατάψυξης, από τα πάνελ μέχρι την εκκίνηση.",
  },
  {
    path: "/refrigeration/commercial",
    title: "Εμπορική ψύξη για υπεραγορές",
    description: "Ψυγεία προβολής, βιτρίνες συντήρησης και καταψύκτες για υπεραγορές, αρτοποιεία και καταστήματα τροφίμων.",
  },
  {
    path: "/mechanical",
    title: "Μηχανολογικές εγκαταστάσεις στην Κύπρο",
    description: "Κλιματισμός και θέρμανση για κατοικίες και επαγγελματικούς χώρους, με έμφαση στην άνεση και στην κατανάλωση.",
  },
  {
    path: "/mechanical/air-conditioning",
    title: "Κλιματισμός στην Κύπρο",
    description: "Συστήματα VRF, split και multi-split, αεραγωγών και μονάδων οροφής, σχεδιασμένα για τον χώρο.",
  },
  {
    path: "/mechanical/heating",
    title: "Αντλίες θερμότητας και θέρμανση",
    description: "Αντλίες θερμότητας, ενδοδαπέδια θέρμανση και θερμαντικά σώματα για νέα και υφιστάμενα κτίρια στην Κύπρο.",
  },
  {
    path: "/service",
    title: "Service ψύξης 24 ώρες",
    description: "Τεχνική υποστήριξη ψυκτικών εγκαταστάσεων 24 ώρες την ημέρα, 7 ημέρες την εβδομάδα, σε όλη την Κύπρο.",
  },
  {
    path: "/projects",
    title: "Έργα ψύξης και θέρμανσης",
    description: "Εγκαταστάσεις ψυκτικών θαλάμων, εμπορικής ψύξης, κλιματισμού και θέρμανσης, με λεζάντα σε κάθε φωτογραφία.",
  },
  {
    path: "/contact",
    title: "Επικοινωνία",
    description: "Τηλέφωνο, διεύθυνση και φόρμα για νέα εγκατάσταση, αναβάθμιση ή τεχνική υποστήριξη.",
  },
];

export function normalizePath(url = "/") {
  const path = String(url || "/").split("?")[0].split("#")[0] || "/";
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path.startsWith("/") ? path : `/${path}`;
}

export function fullTitle(title) {
  return title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Ψύξη και μηχανολογικές εγκαταστάσεις`;
}

export function resolveMeta(url) {
  const path = normalizePath(url);
  if (PRIVATE.some((item) => path === item || path.startsWith(`${item}/`))) {
    return {
      path,
      title: "Σύνδεση",
      description: "Το γραφείο περιεχομένου της Adamou Engineers.",
      noindex: true,
    };
  }
  const exact = PUBLIC_PAGES.find((page) => page.path === path);
  if (exact) return { ...exact, noindex: false };
  if (path.startsWith("/projects/")) {
    const slug = decodeURIComponent(path.slice("/projects/".length));
    const project = projects.find((item) => item.slug === slug);
    if (project) {
      return {
        path,
        title: project.title,
        description: project.summary,
        noindex: false,
      };
    }
  }
  return {
    path,
    title: "Η σελίδα δεν βρέθηκε",
    description: "Αυτή η διεύθυνση δεν ανήκει στη σελίδα της Adamou Engineers.",
    noindex: true,
  };
}

export function escapeAttr(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

/** Stamp the shell document so the first response already names the page. */
export function applySeoHtml(html, url, origin = "") {
  const meta = resolveMeta(url);
  const title = escapeAttr(fullTitle(meta.title));
  const description = escapeAttr(meta.description);
  const canonical = origin ? `${origin.replace(/\/$/, "")}${meta.path === "/" ? "/" : meta.path}` : "";
  let next = html.replace(/<html lang="[^"]*">/, '<html lang="el">');
  next = next.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  if (/<meta\s+name="description"/i.test(next)) {
    next = next.replace(/<meta\s+name="description"[\s\S]*?\/>/i, `<meta name="description" content="${description}" />`);
  } else {
    next = next.replace("</head>", `  <meta name="description" content="${description}" />\n</head>`);
  }
  next = next.replace(/\s*<link rel="canonical"[^>]*>/i, "");
  next = next.replace(/\s*<meta name="robots"[^>]*>/i, "");
  const extra = [
    canonical ? `<link rel="canonical" href="${escapeAttr(canonical)}" />` : "",
    meta.noindex ? '<meta name="robots" content="noindex" />' : "",
  ].filter(Boolean).join("\n    ");
  if (extra) next = next.replace("</head>", `    ${extra}\n  </head>`);
  return next;
}

export function sitemapXml(origin) {
  const host = String(origin || "").replace(/\/$/, "");
  const paths = [
    ...PUBLIC_PAGES.map((page) => page.path),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];
  const urls = paths.map((path) => `  <url><loc>${host}${path === "/" ? "/" : path}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
