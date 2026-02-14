"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Clipboard,
  ExternalLink,
  PartyPopper,
  Asterisk,
  ArrowRight,
} from "lucide-react";

const BASE_URL =
  "https://a757ba42-ed05-4282-80f3-7fe03e3b931b.canvases.tempo.build";

export default function DonePage() {
  const params = useParams();
  const slug = params.slug as string;
  const publicUrl = `${BASE_URL}/u/${slug}`;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for clipboard API not available
      const textArea = document.createElement("textarea");
      textArea.value = publicUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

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
            {/* Celebration Icon */}
            <div className="w-16 h-16 rounded-full bg-lime/30 flex items-center justify-center mx-auto mb-6">
              <PartyPopper className="w-8 h-8 text-dark-green" />
            </div>

            <h1 className="font-display font-extrabold text-3xl text-text-primary mb-2">
              You&apos;re all set! 🎉
            </h1>
            <p className="text-text-secondary text-base mb-8">
              Your Linktree page is live. Share it everywhere!
            </p>

            {/* URL Copy Section */}
            <div className="bg-off-white rounded-2xl p-4 mb-6">
              <p className="text-xs text-text-secondary font-medium mb-2 uppercase tracking-wider">
                Your public URL
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-text-primary truncate">
                    {publicUrl}
                  </p>
                </div>
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
                    copied
                      ? "bg-green-100 text-green-700"
                      : "bg-dark-green text-white hover:bg-dark-green/90"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link
                href={`/u/${slug}`}
                className="w-full flex items-center justify-center gap-2 bg-lime text-dark-green font-bold text-base py-4 px-8 rounded-full hover:bg-lime-300 active:scale-95 transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                Preview your page
              </Link>
              <Link
                href="/create"
                className="w-full flex items-center justify-center gap-2 text-text-secondary font-semibold text-sm py-3 px-8 rounded-full hover:bg-gray-100 transition-all"
              >
                Create another page
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
