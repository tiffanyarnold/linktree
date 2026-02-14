"use client";

import Link from "next/link";
import { Asterisk, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl">
      <div className="flex items-center justify-between bg-white/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-lg shadow-black/5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full border-2 border-text-primary flex items-center justify-center group-hover:bg-lime transition-colors">
            <Asterisk className="w-5 h-5 text-text-primary" strokeWidth={2.5} />
          </div>
          <span className="font-display font-extrabold text-lg text-text-primary hidden sm:block">
            Linktree
          </span>
        </Link>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-2">
          <Link
            href="/u/demo"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-sm font-semibold text-text-primary hover:bg-gray-100 rounded-full transition-colors"
          >
            Try Demo
          </Link>
          <Link
            href="/create"
            className="px-5 py-2 text-sm font-semibold text-white bg-dark-green hover:bg-dark-green/90 rounded-full transition-colors active:scale-95"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="sm:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-5 h-5 text-text-primary" />
          ) : (
            <Menu className="w-5 h-5 text-text-primary" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden mt-2 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-4 shadow-lg shadow-black/5 flex flex-col gap-2 animate-fade-in">
          <Link
            href="/u/demo"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="px-4 py-3 text-sm font-semibold text-text-primary hover:bg-gray-100 rounded-xl transition-colors text-center"
          >
            Try Demo
          </Link>
          <Link
            href="/create"
            onClick={() => setIsMenuOpen(false)}
            className="px-4 py-3 text-sm font-semibold text-white bg-dark-green hover:bg-dark-green/90 rounded-xl transition-colors text-center active:scale-95"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}
