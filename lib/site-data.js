import { createClient } from "@supabase/supabase-js";
import { getSupabasePublicKey, getSupabaseUrl, isSupabaseConfigured } from "./supabase/config";

export const defaultServices = [
  { title: "Systems Engineering & Integration", slug: "sysengg.php" },
  { title: "Product Design & Development", slug: "pdd.php" },
  { title: "Intelligent Systems & Software", slug: "intelligentsys.php" },
  { title: "Manufacturing Systems & Tools", slug: "manufacturingsys.php" },
  { title: "FEA analysis and Simulation", slug: "fea.php" },
  { title: "Sustaining Engineering", slug: "susengg.php" }
];

export const defaultGallery = [
  "/assets/images/gallery/15-0068-10-1.jpg",
  "/assets/images/gallery/untitled.632.jpg",
  "/assets/images/gallery/15-0068-11.jpg",
  "/assets/images/gallery/3203715-000_ASM2.jpg",
  "/assets/images/gallery/assy-gaming_arm2.jpg",
  "/assets/images/gallery/80-071.jpg",
  "/assets/images/gallery/show-room25.jpg",
  "/assets/images/gallery/shutterstock_54906106.jpg",
  "/assets/images/gallery/iso_front4.jpg"
].map((image_url, index) => ({ id: index, image_url, alt_text: "Prime Design gallery" }));

function publicClient() {
  return createClient(getSupabaseUrl(), getSupabasePublicKey(), {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
}

async function publishedRows(table) {
  if (!isSupabaseConfigured()) return null;

  try {
    const { data, error } = await publicClient()
      .from(table)
      .select("*")
      .eq("is_active", true)
      .order("sort_order");
    return error ? null : data;
  } catch {
    return null;
  }
}

export async function getServices({ fallback = true } = {}) {
  const rows = await publishedRows("services");
  return rows?.length ? rows : fallback ? defaultServices : [];
}

export async function getServiceBySlug(slug) {
  if (!isSupabaseConfigured()) return null;

  try {
    const { data, error } = await publicClient()
      .from("services")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();
    return error ? null : data;
  } catch {
    return null;
  }
}

export async function getGallery({ fallback = true } = {}) {
  const rows = await publishedRows("gallery_images");
  return rows?.length ? rows : fallback ? defaultGallery : [];
}

export async function getCustomers() {
  return (await publishedRows("customers")) || [];
}

export async function getTeam() {
  return (await publishedRows("team_members")) || [];
}

export async function getHomepageContent() {
  if (!isSupabaseConfigured()) return null;

  try {
    const { data, error } = await publicClient()
      .from("site_content")
      .select("value")
      .eq("key", "homepage")
      .maybeSingle();
    return error ? null : data?.value || null;
  } catch {
    return null;
  }
}
