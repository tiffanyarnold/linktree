"use client";

import { AlertTriangle, RotateCcw, Home, Asterisk } from "lucide-react";
import Link from "next/link";

export default function CreateError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-off-white">
      {/* Header */}
      <div className="bg-lime py-6 px-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full border-2 border-dark-green flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Asterisk
                className="w-5 h-5 text-dark-green"
                strokeWidth={2.5}
              />
            </div>
            <span className="font-display font-extrabold text-lg text-dark-green">
              Linktree
            </span>
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="max-w-md mx-auto text-center animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>

          <h1 className="font-display font-extrabold text-3xl text-text-primary mb-3">
            Something went wrong
          </h1>
          <p className="text-text-secondary text-lg mb-8">
            We couldn&apos;t load the form. Please try again.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 bg-dark-green text-white font-semibold text-base py-3.5 px-8 rounded-full hover:bg-dark-green/90 active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Try again
            </button>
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
    </div>
  );
}
