"use server";

import {
  createProfile,
  isSlugTaken,
  validateSlug,
  validateUrl,
} from "@/lib/profiles";

export interface FormState {
  success: boolean;
  slug?: string;
  errors?: {
    display_name?: string;
    slug?: string;
    links?: string;
    general?: string;
  };
}

export async function createProfileAction(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const display_name = formData.get("display_name") as string;
  const slug = (formData.get("slug") as string)?.toLowerCase().trim();

  // Collect links
  const links: { title: string; url: string }[] = [];
  for (let i = 0; i < 5; i++) {
    const title = formData.get(`link_title_${i}`) as string;
    const url = formData.get(`link_url_${i}`) as string;
    if (title && url) {
      links.push({ title: title.trim(), url: url.trim() });
    }
  }

  // Validate display name
  if (!display_name || display_name.trim().length === 0) {
    return {
      success: false,
      errors: { display_name: "Display name is required" },
    };
  }

  // Validate slug
  const slugError = validateSlug(slug);
  if (slugError) {
    return { success: false, errors: { slug: slugError } };
  }

  if (await isSlugTaken(slug)) {
    return {
      success: false,
      errors: { slug: "This slug is already taken. Try another one!" },
    };
  }

  // Validate links
  if (links.length === 0) {
    return {
      success: false,
      errors: { links: "Add at least one link" },
    };
  }

  for (const link of links) {
    if (!validateUrl(link.url)) {
      return {
        success: false,
        errors: {
          links: `Invalid URL: "${link.url}". Use a full URL starting with https:// or http://`,
        },
      };
    }
  }

  // Create profile
  try {
    await createProfile(display_name.trim(), slug, links);
    return { success: true, slug };
  } catch (error) {
    console.error("Profile creation error:", error);
    return {
      success: false,
      errors: { general: "Something went wrong. Please try again." },
    };
  }
}
