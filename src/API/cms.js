import {
  createRecord,
  deleteRecord,
  getPublicContent,
  localContent,
  updateRecordsBulk,
  upsertSettings,
} from "../lib/cmsService";

export async function getCmsContent() {
  try {
    return await getPublicContent();
  } catch (error) {
    console.warn("Adamou CMS is using the built-in copy:", error.message);
    return { ...localContent(), error: error.message };
  }
}

export async function getAdminContent() {
  return getPublicContent();
}

export async function saveSettings(settings) {
  const data = await upsertSettings(settings);
  return { success: true, data };
}

export async function createCmsRecord(type, payload) {
  const data = await createRecord(type, payload);
  return { success: true, data };
}

export async function saveCollectionBulk(type, records) {
  const data = await updateRecordsBulk(type, records);
  return { success: true, data };
}

export async function deleteCmsRecord(type, id) {
  const data = await deleteRecord(type, id);
  return { success: true, data };
}
