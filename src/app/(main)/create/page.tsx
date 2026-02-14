"use client";

import { Plus, Trash2, Loader2, Link as LinkIcon, Asterisk } from "lucide-react";
import { useState, useEffect, useRef, Suspense } from "react";
import { useFormStatus, useFormState } from "react-dom";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createProfileAction, FormState } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-dark-green text-white font-semibold text-lg py-4 px-8 rounded-full hover:bg-dark-green/90 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg shadow-dark-green/20 flex items-center justify-center gap-2"
    >
      {pending ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          Creating...
        </>
      ) : (
        "Create my Linktree"
      )}
    </button>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-off-white" />}>
      <CreatePageContent />
    </Suspense>
  );
}

function CreatePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("slug") || "";
  const nextLinkId = useRef(1);
  const [state, formAction] = useFormState<FormState, FormData>(
    createProfileAction,
    { success: false }
  );
  const [links, setLinks] = useState<{ id: number; title: string; url: string }[]>([
    { id: 0, title: "", url: "" },
  ]);

  useEffect(() => {
    if (state.success && state.slug) {
      router.push(`/done/${state.slug}`);
    }
  }, [state.success, state.slug, router]);

  const addLink = () => {
    if (links.length < 5) {
      setLinks([...links, { id: nextLinkId.current++, title: "", url: "" }]);
    }
  };

  const removeLink = (id: number) => {
    if (links.length > 1) {
      setLinks(links.filter((link) => link.id !== id));
    }
  };

  const updateLink = (id: number, field: "title" | "url", value: string) => {
    setLinks(links.map((link) => (link.id === id ? { ...link, [field]: value } : link)));
  };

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
        <div className="animate-fade-in">
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-text-primary mb-2">
            Create your page
          </h1>
          <p className="text-text-secondary text-lg mb-8">
            Fill in the details below to build your link-in-bio page.
          </p>
        </div>

        <form action={formAction} className="animate-fade-in-delay-1">
          <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8 space-y-6">
            {/* Display Name */}
            <div className="space-y-2">
              <label
                htmlFor="display_name"
                className="text-sm font-semibold text-text-primary"
              >
                Display Name
              </label>
              <input
                type="text"
                id="display_name"
                name="display_name"
                placeholder="e.g. Jane Doe"
                maxLength={50}
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 text-text-primary font-medium placeholder:text-gray-400 focus:border-lime focus:ring-4 focus:ring-lime/20 focus:outline-none transition-all"
              />
              {state.errors?.display_name && (
                <p className="text-sm text-red-500 font-medium animate-fade-in">
                  {state.errors.display_name}
                </p>
              )}
            </div>

            {/* Slug */}
            <div className="space-y-2">
              <label
                htmlFor="slug"
                className="text-sm font-semibold text-text-primary"
              >
                Choose your URL
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary font-medium">
                  linktree/
                </span>
                <input
                  type="text"
                  id="slug"
                  name="slug"
                  placeholder="your-name"
                  defaultValue={initialSlug}
                  maxLength={30}
                  className="w-full pl-[5.5rem] pr-4 py-3.5 rounded-xl border-2 border-gray-200 text-text-primary font-medium placeholder:text-gray-400 focus:border-lime focus:ring-4 focus:ring-lime/20 focus:outline-none transition-all"
                />
              </div>
              {state.errors?.slug && (
                <p className="text-sm text-red-500 font-medium animate-fade-in">
                  {state.errors.slug}
                </p>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 pt-2">
              <h2 className="font-display font-bold text-xl text-text-primary mb-1">
                Your Links
              </h2>
              <p className="text-sm text-text-secondary mb-4">
                Add up to 5 links to display on your page.
              </p>
            </div>

            {/* Link Inputs */}
            <div className="space-y-4">
              {links.map((link, i) => (
                <div
                  key={link.id}
                  className="flex gap-3 items-start animate-fade-in"
                >
                  <div className="flex-1 space-y-2">
                    <div className="flex gap-3">
                      <input
                        type="text"
                        name={`link_title_${i}`}
                        placeholder="Link title"
                        maxLength={80}
                        value={link.title}
                        onChange={(e) => updateLink(link.id, "title", e.target.value)}
                        className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 text-text-primary font-medium placeholder:text-gray-400 focus:border-lime focus:ring-4 focus:ring-lime/20 focus:outline-none transition-all text-sm"
                      />
                      {links.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeLink(link.id)}
                          className="p-3 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                          aria-label="Remove link"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="url"
                        name={`link_url_${i}`}
                        placeholder="https://example.com"
                        value={link.url}
                        onChange={(e) => updateLink(link.id, "url", e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 text-text-primary font-medium placeholder:text-gray-400 focus:border-lime focus:ring-4 focus:ring-lime/20 focus:outline-none transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {state.errors?.links && (
              <p className="text-sm text-red-500 font-medium animate-fade-in">
                {state.errors.links}
              </p>
            )}

            {state.errors?.general && (
              <p className="text-sm text-red-500 font-medium animate-fade-in">
                {state.errors.general}
              </p>
            )}

            {/* Add Link Button */}
            {links.length < 5 && (
              <button
                type="button"
                onClick={addLink}
                className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 text-text-secondary font-medium text-sm hover:border-lime hover:text-dark-green hover:bg-lime/5 transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add another link ({links.length}/5)
              </button>
            )}

            {/* Submit */}
            <div className="pt-2">
              <SubmitButton />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
