"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Asterisk, Home, Search } from "lucide-react";

export default function NotFound() {
  const params = useParams();
  const slug = (params?.slug as string) || "";

  return (
    <div className="min-h-screen bg-off-white flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center animate-fade-in">
        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-lime/30 flex items-center justify-center mx-auto mb-6">
          <Search className="w-10 h-10 text-dark-green" />
        </div>

        <h1 className="font-display font-extrabold text-4xl text-text-primary mb-3">
          Page not found
        </h1>
        <p className="text-text-secondary text-lg mb-8">
          This profile doesn&apos;t exist yet. Maybe you&apos;d like to claim
          it?
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={slug ? `/create?slug=${encodeURIComponent(slug)}` : "/create"}
            className="inline-flex items-center justify-center gap-2 bg-dark-green text-white font-semibold text-base py-3.5 px-8 rounded-full hover:bg-dark-green/90 active:scale-95 transition-all"
          >
            <Asterisk className="w-4 h-4" strokeWidth={2.5} />
            Create this page
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 text-text-secondary font-semibold text-base py-3.5 px-8 rounded-full hover:bg-gray-100 transition-all"
          >
            <Home className="w-4 h-4" />
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
