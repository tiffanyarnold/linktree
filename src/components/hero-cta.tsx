"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function HeroCTA() {
  const [slug, setSlug] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    const trimmed = slug.trim();
    if (trimmed) {
      router.push(`/create?slug=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/create");
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto mb-6">
      <div className="relative w-full sm:flex-1 min-w-0">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary font-medium text-base whitespace-nowrap pointer-events-none">
          linktree/
        </span>
        <input
          type="text"
          placeholder="yourname"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSubmit();
            }
          }}
          className="w-full pl-[5.75rem] pr-4 py-4 rounded-2xl bg-white border-2 border-transparent text-text-primary font-medium text-base placeholder:text-gray-400 focus:outline-none focus:border-dark-green/30 focus:ring-4 focus:ring-dark-green/10 transition-all shadow-sm"
        />
      </div>
      <button
        type="button"
        onClick={handleSubmit}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-dark-green text-white font-semibold text-lg px-8 py-4 rounded-full hover:bg-dark-green/90 active:scale-95 transition-all shadow-lg shadow-dark-green/20"
      >
        Get started for free
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
