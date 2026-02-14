"use client";

import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-off-white flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center animate-fade-in">
        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-red-500" />
        </div>

        <h1 className="font-display font-extrabold text-4xl text-text-primary mb-3">
          Something went wrong
        </h1>
        <p className="text-text-secondary text-lg mb-8">
          An unexpected error occurred. Please try again.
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
  );
}
