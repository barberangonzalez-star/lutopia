"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase";

// Quita acentos (marcas diacríticas Unicode U+0300–U+036F) sin depender de
// escapes unicode en el código fuente, para evitar problemas de encoding.
function stripDiacritics(text) {
  return text
    .normalize("NFD")
    .split("")
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code < 0x0300 || code > 0x036f;
    })
    .join("");
}

function slugify(text) {
  return stripDiacritics(text.toString())
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function createBusiness(formData) {
  const name = (formData.get("name") || "").toString().trim();
  const color = (formData.get("color") || "#6366f1").toString();

  if (!name) {
    throw new Error("El nombre es obligatorio.");
  }

  const supabase = getSupabaseAdmin();
  const baseSlug = slugify(name) || "negocio";
  let slug = baseSlug;
  let attempt = 0;

  // Reintenta con un sufijo si el slug ya existe (nombre repetido).
  while (true) {
    const { error } = await supabase.from("businesses").insert({ name, slug, color });

    if (!error) break;

    const isDuplicateSlug = error.code === "23505";
    attempt += 1;

    if (!isDuplicateSlug || attempt > 5) {
      throw new Error(error.message);
    }

    slug = `${baseSlug}-${attempt}`;
  }

  revalidatePath("/negocios");
}
