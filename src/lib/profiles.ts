import { Profile } from "./types";
import { getSupabaseClient, getSupabaseServiceClient } from "./supabase";

export async function getProfile(slug: string): Promise<Profile | null> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    display_name: data.display_name,
    slug: data.slug,
    links: data.links as { title: string; url: string }[],
    created_at: data.created_at,
  };
}

export async function isSlugTaken(slug: string): Promise<boolean> {
  const supabase = getSupabaseClient();
  const { data } = await supabase
    .from("profiles")
    .select("id")
    .eq("slug", slug)
    .single();

  return !!data;
}

export async function createProfile(
  display_name: string,
  slug: string,
  links: { title: string; url: string }[]
): Promise<Profile> {
  const supabase = getSupabaseServiceClient();
  const { data, error } = await supabase
    .from("profiles")
    .insert({
      display_name,
      slug,
      links,
    })
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to create profile");
  }

  return {
    id: data.id,
    display_name: data.display_name,
    slug: data.slug,
    links: data.links as { title: string; url: string }[],
    created_at: data.created_at,
  };
}

export async function deleteProfile(slug: string): Promise<boolean> {
  const supabase = getSupabaseServiceClient();
  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("slug", slug);

  if (error) {
    throw new Error(error.message || "Failed to delete profile");
  }

  return true;
}

export function validateUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateSlug(slug: string): string | null {
  if (!slug) return "Slug is required";
  if (slug.length < 3) return "Slug must be at least 3 characters";
  if (slug.length > 30) return "Slug must be 30 characters or less";
  if (!/^[a-z0-9-]+$/.test(slug))
    return "Slug can only contain lowercase letters, numbers, and hyphens";
  return null;
}
