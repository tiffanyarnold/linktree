"use server";

import { deleteProfile } from "@/lib/profiles";
import { redirect } from "next/navigation";

export async function deleteProfileAction(slug: string): Promise<{ success: boolean; error?: string }> {
  // Prevent deleting the demo profile
  if (slug === "demo") {
    return { success: false, error: "Cannot delete the demo profile." };
  }

  try {
    await deleteProfile(slug);
  } catch (error) {
    console.error("Delete profile error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }

  redirect("/");
}
