import { galleries as builtinGalleries, heroSlides as builtinHero, projects as builtinProjects } from "./site";

function imageLines(value, fallbackLabel) {
  return String(value || "")
    .split(/\r?\n/)
    .map((line) => {
      const [src, label] = line.split("|").map((part) => part.trim());
      if (!src) return null;
      return { src, label: label || fallbackLabel };
    })
    .filter(Boolean);
}

/** Builtin projects stay available, and a saved project replaces the matching one. */
export function mergeProjects(rows) {
  const remote = cmsProjects(rows);
  if (!rows?.some((row) => row.slug)) return builtinProjects;
  const bySlug = new Map(remote.map((item) => [item.slug, item]));
  const seen = new Set();
  const merged = builtinProjects.map((base) => {
    seen.add(base.slug);
    const over = bySlug.get(base.slug);
    if (!over) return base;
    return {
      ...base,
      ...over,
      image: over.image || base.image,
      images: over.images?.length ? over.images : base.images,
      summary: over.summary || base.summary,
      body: over.body || base.body,
    };
  });
  remote.forEach((item) => {
    if (!seen.has(item.slug)) merged.push(item);
  });
  return merged;
}

export function cmsProjects(rows) {
  const usable = (rows || []).filter((row) => row.slug);
  if (!usable.length) return builtinProjects;
  return usable.map((row) => {
    const images = imageLines(row.images, row.title);
    return {
      slug: row.slug,
      title: row.title,
      homeTitle: row.home_title || "",
      category: row.category || row.sector || "",
      filter: row.section || row.category || "",
      image: row.image_url || images[0]?.src || "",
      images,
      summary: row.summary || "",
      body: row.description || "",
      featured: Boolean(row.is_featured),
    };
  });
}

export function cmsHero(rows) {
  if (!rows?.length) return builtinHero;
  return rows.map((row) => ({
    image: row.image_url,
    kicker: row.kicker || "",
    title: row.title,
    sub: row.subtitle || "",
    text: row.body || "",
    to: row.href || "/",
    cta: row.cta || "",
  }));
}

export function cmsGalleries(rows) {
  if (!rows?.length) return builtinGalleries;
  const groups = [];
  rows.forEach((row) => {
    let group = groups.find((item) => item.id === row.group_key);
    if (!group) {
      group = { id: row.group_key, title: row.group_title || "", shots: [] };
      groups.push(group);
    }
    if (row.note) group.note = row.note;
    if (row.note_el) group.noteEl = row.note_el;
    if (row.image_url) group.shots.push({ src: row.image_url, label: row.label || "" });
  });
  return groups.length ? groups : builtinGalleries;
}
