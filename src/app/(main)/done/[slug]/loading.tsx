import { Asterisk } from "lucide-react";
import Link from "next/link";

export default function DoneLoading() {
  return (
    <div className="min-h-screen bg-lime flex flex-col">
      {/* Header */}
      <div className="py-6 px-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full border-2 border-dark-green flex items-center justify-center">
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
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center animate-pulse">
            {/* Icon placeholder */}
            <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-6" />

            {/* Title placeholder */}
            <div className="h-8 bg-gray-200 rounded-xl w-3/4 mx-auto mb-3" />
            <div className="h-5 bg-gray-100 rounded-lg w-2/3 mx-auto mb-8" />

            {/* URL box placeholder */}
            <div className="bg-off-white rounded-2xl p-4 mb-6">
              <div className="h-3 bg-gray-200 rounded w-24 mx-auto mb-3" />
              <div className="h-10 bg-gray-200 rounded-xl" />
            </div>

            {/* Button placeholders */}
            <div className="space-y-3">
              <div className="h-14 bg-gray-200 rounded-full" />
              <div className="h-12 bg-gray-100 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
