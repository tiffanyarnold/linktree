"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Clipboard,
  ExternalLink,
  PartyPopper,
  Asterisk,
  ArrowRight,
  Trash2,
} from "lucide-react";
import { deleteProfileAction } from "./actions";

export default function DonePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const publicUrl = `${origin}/u/${slug}`;
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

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

  const handleDelete = async () => {
    setIsDeleting(true);
    setDeleteError(null);
    try {
      const result = await deleteProfileAction(slug);
      if (!result.success) {
        setDeleteError(result.error || "Failed to delete.");
        setIsDeleting(false);
      }
      // If success, the server action redirects to /
    } catch {
      // redirect() throws a NEXT_REDIRECT error which is expected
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
              <a
                href={`/u/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-lime text-dark-green font-bold text-base py-4 px-8 rounded-full hover:bg-lime-300 active:scale-95 transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                Preview your page
              </a>
              <Link
                href="/create"
                className="w-full flex items-center justify-center gap-2 text-text-secondary font-semibold text-sm py-3 px-8 rounded-full hover:bg-gray-100 transition-all"
              >
                Create another page
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Delete Section */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              {!showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex items-center justify-center gap-2 text-xs text-text-secondary hover:text-red-500 transition-colors mx-auto"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete this page
                </button>
              ) : (
                <div className="space-y-3 animate-in fade-in duration-300">
                  <p className="text-sm text-red-600 font-medium">
                    Are you sure? This cannot be undone.
                  </p>
                  {deleteError && (
                    <p className="text-xs text-red-500">{deleteError}</p>
                  )}
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="px-5 py-2 bg-red-500 text-white text-sm font-semibold rounded-full hover:bg-red-600 active:scale-95 transition-all disabled:opacity-50"
                    >
                      {isDeleting ? "Deleting..." : "Yes, delete"}
                    </button>
                    <button
                      onClick={() => {
                        setShowDeleteConfirm(false);
                        setDeleteError(null);
                      }}
                      className="px-5 py-2 bg-gray-100 text-text-secondary text-sm font-semibold rounded-full hover:bg-gray-200 active:scale-95 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
