import { defaultContent } from "../data/defaultContent";
import { asBool } from "../utils/content";
import { isSupabaseConfigured, requireAuthSession, supabase } from "./supabase";

const TABLES = {
  services: "services",
  projects: "projects",
  heroSlides: "hero_slides",
  galleryItems: "gallery_items",
  testimonials: "testimonials",
  brands: "brands",
  careers: "careers",
  chapters: "chapters",
};

function asText(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

function shapeRow(row, kind) {
  const next = { ...row };
  if ("display_order" in next) next.display_order = Number(next.display_order) || 0;
  if (kind === "services") next.is_featured = asBool(next.is_featured);
  if (kind === "projects") next.is_featured = asBool(next.is_featured);
  if (kind === "careers") next.is_open = asBool(next.is_open);
  return next;
}

export function normalizeContent(data, source = "local") {
  const settings = { ...defaultContent.settings };
  Object.entries(data?.settings || {}).forEach(([key, value]) => {
    if (key in settings) settings[key] = asText(value);
  });

  return {
    settings,
    services: (data?.services || []).map((row) => shapeRow(row, "services")),
    projects: (data?.projects || []).map((row) => shapeRow(row, "projects")),
    testimonials: data?.testimonials || [],
    brands: data?.brands || [],
    careers: (data?.careers || []).map((row) => shapeRow(row, "careers")),
    chapters: data?.chapters || [],
    heroSlides: data?.heroSlides || [],
    galleryItems: data?.galleryItems || [],
    source,
  };
}

export function localContent() {
  return normalizeContent(defaultContent, "local");
}

async function readOptional(table) {
  const result = await supabase.from(table).select("*").order("display_order", { ascending: true });
  if (!result.error) return result.data || [];
  const message = result.error.message || "";
  if (/does not exist|schema cache|Could not find the table/i.test(message)) return [];
  throw new Error(message);
}

export async function getPublicContent() {
  if (!isSupabaseConfigured) return localContent();

  const [settingsResult, servicesResult, projectsResult, testimonialsResult, brandsResult, careersResult, chaptersResult] =
    await Promise.all([
      supabase.from("content_settings").select("key,value"),
      supabase.from("services").select("*").order("display_order", { ascending: true }),
      supabase.from("projects").select("*").order("display_order", { ascending: true }),
      supabase.from("testimonials").select("*").order("display_order", { ascending: true }),
      supabase.from("brands").select("*").order("display_order", { ascending: true }),
      supabase.from("careers").select("*").order("display_order", { ascending: true }),
      supabase.from("chapters").select("*").order("display_order", { ascending: true }),
    ]);

  const failed = [
    settingsResult,
    servicesResult,
    projectsResult,
    testimonialsResult,
    brandsResult,
    careersResult,
    chaptersResult,
  ].find((result) => result.error);

  if (failed?.error) {
    throw new Error(failed.error.message || "CMS tables are not available yet");
  }

  const settings = Object.fromEntries((settingsResult.data || []).map((row) => [row.key, row.value]));
  const [heroSlides, galleryItems] = await Promise.all([readOptional("hero_slides"), readOptional("gallery_items")]);

  return normalizeContent(
    {
      settings,
      services: servicesResult.data,
      projects: projectsResult.data,
      testimonials: testimonialsResult.data,
      brands: brandsResult.data,
      careers: careersResult.data,
      chapters: chaptersResult.data,
      heroSlides,
      galleryItems,
    },
    "remote"
  );
}

export async function upsertSettings(settings) {
  await requireAuthSession();
  const rows = Object.entries(settings || {}).map(([key, value]) => ({ key, value: value ?? "" }));
  if (!rows.length) return settings;

  const { error } = await supabase.from("content_settings").upsert(rows, { onConflict: "key" });
  if (error) throw new Error(error.message);
  return settings;
}

async function mutate(type, action, payload, id) {
  await requireAuthSession();
  const table = TABLES[type];
  if (!table) throw new Error(`Unknown collection: ${type}`);

  let query = supabase.from(table);
  if (action === "insert") query = query.insert([payload]).select("*").single();
  if (action === "update") query = query.update(payload).eq("id", id).select("*").single();
  if (action === "delete") query = query.delete().eq("id", id).select("*").single();

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

export function createRecord(type, payload) {
  return mutate(type, "insert", payload);
}

export function updateRecord(type, id, payload) {
  return mutate(type, "update", payload, id);
}

export function deleteRecord(type, id) {
  return mutate(type, "delete", null, id);
}

export async function updateRecordsBulk(type, records) {
  await requireAuthSession();
  const table = TABLES[type];
  if (!table) throw new Error(`Unknown collection: ${type}`);
  if (!records.length) return [];

  const results = await Promise.all(
    records.map(({ id, ...payload }) => supabase.from(table).update(payload).eq("id", id).select("*").single())
  );

  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(failed.error.message);
  return results.map((result) => shapeRow(result.data, type));
}
