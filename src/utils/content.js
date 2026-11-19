export function asBool(value) {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value === 1;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    return normalized === "true" || normalized === "t" || normalized === "1" || normalized === "yes";
  }
  return false;
}

export function sorted(list = []) {
  return [...list].sort((a, b) => {
    const order = (Number(a.display_order) || 0) - (Number(b.display_order) || 0);
    if (order) return order;
    return String(a.name || a.title || a.author || "").localeCompare(
      String(b.name || b.title || b.author || "")
    );
  });
}

export function featured(list = [], limit) {
  const all = sorted(list);
  const picked = all.filter((item) => asBool(item.is_featured));
  const source = picked.length ? picked : all;
  return typeof limit === "number" ? source.slice(0, limit) : source;
}

export function pad(value) {
  return String(value).padStart(2, "0");
}

export function cssUrl(value) {
  const clean = String(value || "").trim();
  if (/^https?:\/\/[^\s"'()]+$/i.test(clean)) return clean;
  if (/^\/[^\s"'()]+$/.test(clean)) return clean;
  return "";
}

export function safeHref(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
  } catch {
    return "";
  }
  return "";
}

export function telHref(value) {
  const digits = String(value || "").replace(/[^\d+]/g, "");
  return digits.length >= 6 ? `tel:${digits}` : "";
}

export function mailHref(value) {
  const email = String(value || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "";
  return `mailto:${email}`;
}

export function formspreeEndpoint(id) {
  const clean = String(id || "").trim();
  if (!/^[a-zA-Z0-9]{4,}$/.test(clean)) return "";
  return `https://formspree.io/f/${clean}`;
}

export function galleryItems(settings = {}) {
  return [1, 2, 3, 4]
    .map((index) => ({
      id: `gallery-${index}`,
      src: cssUrl(settings[`galleryImage${index}`]),
      caption: settings[`galleryCaption${index}`] || "",
    }))
    .filter((item) => item.src);
}

export function statItems(settings = {}) {
  return [
    [settings.yearsValue, settings.yearsSuffix, settings.yearsLabel],
    [settings.unitsValue, settings.unitsSuffix, settings.unitsLabel],
    [settings.serviceValue, settings.serviceSuffix, settings.serviceLabel],
    [settings.focusValue, settings.focusSuffix, settings.focusLabel],
  ].filter(([value, , label]) => value && label);
}
