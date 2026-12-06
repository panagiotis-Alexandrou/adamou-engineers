import { supabase } from "./supabase";

const BUCKET = "site-media";
const MAX_EDGE = 1600;

function prepareImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, MAX_EDGE / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (!blob) reject(new Error("Could not prepare that photo."));
          else resolve(blob);
        },
        "image/jpeg",
        0.82
      );
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That file is not a photo."));
    };
    image.src = url;
  });
}

export async function uploadSitePhoto(file) {
  if (!file) throw new Error("Choose a photo first.");
  const blob = await prepareImage(file);
  const path = `uploads/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) {
    const message = error.message || "Upload failed.";
    if (/bucket|not found|does not exist/i.test(message)) {
      throw new Error("Photo storage is not ready. Run the site-media SQL in Supabase, then try again.");
    }
    throw new Error(message);
  }
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  if (!data?.publicUrl) throw new Error("The photo uploaded, but it has no public address.");
  return data.publicUrl;
}
