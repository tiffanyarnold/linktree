import { getProfile } from "@/lib/profiles";
import { notFound } from "next/navigation";
import { ExternalLink, Asterisk } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const profile = await getProfile(params.slug);

  if (!profile) {
    return {
      title: "Profile Not Found | Linktree",
      description: "This profile does not exist.",
    };
  }

  const linkCount = profile.links.length;
  const description = `Check out ${profile.display_name}'s links — ${linkCount} link${linkCount !== 1 ? "s" : ""} to explore.`;
  const title = `${profile.display_name} | Linktree`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "profile",
      url: `/u/${profile.slug}`,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function PublicProfilePage({ params }: PageProps) {
  const profile = await getProfile(params.slug);

  if (!profile) {
    notFound();
  }

  // Generate avatar initials
  const initials = profile.display_name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime via-lime/80 to-off-white flex flex-col">
      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-6 pt-16 pb-12">
        <div className="max-w-md w-full animate-fade-in">
          {/* Profile Header */}
          <div className="text-center mb-10">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-dark-green text-white font-display font-extrabold text-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-dark-green/20">
              {initials}
            </div>
            <h1 className="font-display font-extrabold text-2xl text-dark-green mb-1">
              {profile.display_name}
            </h1>
            <p className="text-dark-green/60 text-sm font-medium">
              @{profile.slug}
            </p>
          </div>

          {/* Link Buttons */}
          <div className="space-y-3">
            {profile.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full flex items-center justify-between bg-white rounded-2xl py-4 px-6 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200 border border-gray-100"
                style={{
                  animationDelay: `${index * 0.08}s`,
                }}
              >
                <span className="font-semibold text-text-primary text-base group-hover:text-dark-green transition-colors">
                  {link.title}
                </span>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-dark-green transition-colors flex-shrink-0 ml-3" />
              </a>
            ))}
          </div>

          {/* Branding */}
          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-dark-green transition-colors"
            >
              <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center">
                <Asterisk className="w-3.5 h-3.5" strokeWidth={2.5} />
              </div>
              <span className="text-sm font-semibold">
                Made with Linktree
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
