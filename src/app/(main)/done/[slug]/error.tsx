"use client";

import { AlertTriangle, RotateCcw, Home, Asterisk } from "lucide-react";
import Link from "next/link";

export default function DoneError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-lime flex flex-col">
      {/* Header */}
      <div className="py-6 px-6">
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

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 pb-12">
        <div className="max-w-md w-full animate-fade-in">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>

            <h1 className="font-display font-extrabold text-3xl text-text-primary mb-3">
              Something went wrong
            </h1>
            <p className="text-text-secondary text-base mb-8">
              We couldn&apos;t load your success page. Your page may still have
              been created.
            </p>

            <div className="space-y-3">
              <button
                onClick={reset}
                className="w-full inline-flex items-center justify-center gap-2 bg-dark-green text-white font-semibold text-base py-4 px-8 rounded-full hover:bg-dark-green/90 active:scale-95 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                Try again
              </button>
              <Link
                href="/"
                className="w-full inline-flex items-center justify-center gap-2 text-text-secondary font-semibold text-sm py-3 px-8 rounded-full hover:bg-gray-100 transition-all"
              >
                <Home className="w-4 h-4" />
                Go home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
