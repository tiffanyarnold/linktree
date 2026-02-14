import { Asterisk } from "lucide-react";

export default function CreateLoading() {
  return (
    <div className="min-h-screen bg-off-white">
      {/* Header skeleton */}
      <div className="bg-lime py-6 px-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full border-2 border-dark-green flex items-center justify-center">
              <Asterisk
                className="w-5 h-5 text-dark-green"
                strokeWidth={2.5}
              />
            </div>
            <span className="font-display font-extrabold text-lg text-dark-green">
              Linktree
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="animate-pulse space-y-4 mb-8">
          <div className="h-9 bg-gray-200 rounded-xl w-3/5" />
          <div className="h-5 bg-gray-200 rounded-lg w-4/5" />
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8 space-y-6 animate-pulse">
          {/* Display Name field */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-28" />
            <div className="h-12 bg-gray-100 rounded-xl" />
          </div>

          {/* Slug field */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-32" />
            <div className="h-12 bg-gray-100 rounded-xl" />
          </div>

          {/* Divider + Links heading */}
          <div className="border-t border-gray-100 pt-4 space-y-2">
            <div className="h-6 bg-gray-200 rounded w-24" />
            <div className="h-4 bg-gray-100 rounded w-56" />
          </div>

          {/* Link row */}
          <div className="space-y-2">
            <div className="h-12 bg-gray-100 rounded-xl" />
            <div className="h-12 bg-gray-100 rounded-xl" />
          </div>

          {/* Submit button */}
          <div className="pt-2">
            <div className="h-14 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
