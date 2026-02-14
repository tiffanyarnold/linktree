import { Profile } from "./types";
import fs from "fs";
import path from "path";

// File-based JSON store for profiles (persists between requests)
const DATA_FILE = path.join(process.cwd(), "profiles-data.json");

const DEMO_PROFILE: Profile = {
  id: "demo-001",
  display_name: "Demo User",
  slug: "demo",
  links: [
    { title: "My Portfolio", url: "https://tiffanyarnold.github.io/" },
    {
      title: "My LinkedIn",
      url: "https://www.linkedin.com/in/tiffanyoarnold/",
    },
    {
      title: "My YouTube Channel",
      url: "https://www.youtube.com/@NewFans",
    },
    { title: "GitHub Projects", url: "https://github.com/tiffanyarnold" },
    {
      title: "Contact Me",
      url: "https://pursuit-core.slack.com/team/U01F534E27P",
    },
  ],
  created_at: new Date().toISOString(),
};

function readProfiles(): Map<string, Profile> {
  const profiles = new Map<string, Profile>();

  // Always include demo profile
  profiles.set("demo", DEMO_PROFILE);

  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      const data: Record<string, Profile> = JSON.parse(raw);
      for (const [key, value] of Object.entries(data)) {
        profiles.set(key, value);
      }
    }
  } catch {
    // If file is corrupted, start fresh (demo profile still available)
  }

  return profiles;
}

function writeProfiles(profiles: Map<string, Profile>): void {
  const data: Record<string, Profile> = {};
  for (const [key, value] of profiles.entries()) {
    if (key !== "demo") {
      data[key] = value;
    }
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export function getProfile(slug: string): Profile | null {
  const profiles = readProfiles();
  return profiles.get(slug) || null;
}

export function isSlugTaken(slug: string): boolean {
  const profiles = readProfiles();
  return profiles.has(slug);
}

export function createProfile(
  display_name: string,
  slug: string,
  links: { title: string; url: string }[]
): Profile {
  const profiles = readProfiles();
  const profile: Profile = {
    id: `profile-${Date.now()}`,
    display_name,
    slug,
    links,
    created_at: new Date().toISOString(),
  };
  profiles.set(slug, profile);
  writeProfiles(profiles);
  return profile;
}

export function validateUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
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
