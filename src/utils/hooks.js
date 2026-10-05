import Resizer from "react-image-file-resizer";
import supabase from "../config/supabse-client";
import toast from "react-hot-toast";
import { normalizeActivityRecord } from "./construction";
export const resizeFile = (file) =>
  new Promise((resolve, reject) => {
    const outputFormat = file.type === "image/png" ? "PNG" : "JPEG";
    const outputMimeType =
      file.type === "image/png" ? "image/png" : "image/jpeg";

    Resizer.imageFileResizer(
      file,
      1600,
      1600,
      outputFormat,
      90,
      0,
      (uri) => {
        fetch(uri)
          .then((res) => res.blob())
          .then((blob) => {
            const resizedFile = new File([blob], file.name, {
              type: outputMimeType,
              lastModified: Date.now(),
            });
            resolve(resizedFile);
          })
          .catch(reject);
      },
      "base64",
      1600,
      1600
    );
  });

// ____ FONCTION POUR OBTENIR LE CHEMIN D'ACCÈS D'UNE IMAGE DANS LE STORAGE
export function getStoragePath(publicUrl) {
  const url = new URL(publicUrl);
  return decodeURIComponent(url.pathname.split("/bauhausSocket/")[1]);
}

export const getImagesByFolder = async (folder) => {
  let all = [];
  let offset = 0;

  while (true) {
    const { data, error } = await supabase.storage
      .from("bauhausSocket")
      .list(folder, { limit: 100, offset });

    if (error) throw error;
    if (!data.length) break;

    all.push(...data);
    offset += 100;
  }

  const latestBySlot = all
    .filter((f) => f.name !== ".emptyFolderPlaceholder")
    .map((img) => ({
      index: Number(img.name.split("_")[0]), // slot index, file name: "<slot>_<timestamp>"
      timestamp: Number(img.name.split("_")[1]) || 0,
      folder,
      publicUrl: supabase.storage
        .from("bauhausSocket")
        .getPublicUrl(`${folder}/${img.name}`).data.publicUrl,
    }))
    // Several files may share a slot: keep only the latest upload per slot.
    // Files without a numeric slot prefix are kept untouched (legacy uploads).
    .reduce((acc, img) => {
      if (!Number.isInteger(img.index)) {
        acc.unnumbered.push(img);
        return acc;
      }
      const current = acc.bySlot.get(img.index);
      if (!current || img.timestamp >= current.timestamp)
        acc.bySlot.set(img.index, img);
      return acc;
    }, { bySlot: new Map(), unnumbered: [] });

  return [
    ...Array.from(latestBySlot.bySlot.values()).sort(
      (a, b) => a.index - b.index,
    ),
    ...latestBySlot.unnumbered,
  ];
};

export const getAllImages = async () => {
  const folders = [
    "page_accueil",
    "promotion_immobiliere",
    "ivoire_horizons_angre",
    "construction",
  ];
  let all = [];

  for (const folder of folders) {
    const images = await getImagesByFolder(folder);
    all.push(...images);
  }

  return all;
};

export const getAllTexts = async () => {
  try {
    const { data, error } = await supabase
      .from("TextBauhaus")
      .select("*")
      .eq("id", 1);
    if (error) throw error;

    // Legacy advertising content must never reach the public site or admin.
    return (data ?? []).map(normalizeActivityRecord);
  } catch (error) {
    toast.error(error.message);
    return [];
  }
};
