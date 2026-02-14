import Link from "next/link";
import Navbar from "@/components/navbar";
import HeroCTA from "@/components/hero-cta";
import { Asterisk, ArrowRight, Sparkles, Link2, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen bg-lime flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-lime-300/50 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-lime-200/50 blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto text-center animate-fade-in">
          {/* Star badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-8 shadow-sm">
            <Asterisk className="w-4 h-4 text-dark-green" strokeWidth={3} />
            <span className="text-sm font-semibold text-dark-green">
              Simple. Fast. Free.
            </span>
          </div>

          <h1 className="font-display font-extrabold text-5xl md:text-7xl text-dark-green leading-[1.05] tracking-tight mb-6">
            A link in bio
            <br />
            built for you.
          </h1>

          <p className="text-lg md:text-xl text-dark-green/70 font-medium max-w-lg mx-auto mb-10 leading-relaxed">
            Join millions of creators using Linktree for their link in bio. One
            link to help you share everything you create, curate and sell from
            your social media profiles.
          </p>

          {/* CTA Input + Button */}
          <HeroCTA />

          <Link
            href="/u/demo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-dark-green/60 hover:text-dark-green font-medium text-sm transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Try the demo →
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-off-white py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-text-primary text-center mb-4">
            Everything you need
          </h2>
          <p className="text-text-secondary text-center text-lg mb-16 max-w-xl mx-auto">
            Create your link-in-bio page in seconds. No sign-up required.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-lime/30 flex items-center justify-center mb-5">
                <Zap className="w-6 h-6 text-dark-green" />
              </div>
              <h3 className="font-display font-bold text-xl text-text-primary mb-2">
                Lightning Fast
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Create your page in under a minute. Just add your links and
                you&apos;re live.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-lime/30 flex items-center justify-center mb-5">
                <Link2 className="w-6 h-6 text-dark-green" />
              </div>
              <h3 className="font-display font-bold text-xl text-text-primary mb-2">
                Up to 5 Links
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Add your most important links — social media, portfolio,
                shop, and more.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-lime/30 flex items-center justify-center mb-5">
                <Sparkles className="w-6 h-6 text-dark-green" />
              </div>
              <h3 className="font-display font-bold text-xl text-text-primary mb-2">
                Share Anywhere
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Get a unique URL to put in your Instagram, TikTok, Twitter
                bio, or anywhere else.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-dark-green py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-6">
            Ready to build your page?
          </h2>
          <p className="text-white/60 text-lg mb-10">
            It takes less than 60 seconds. No sign-up needed.
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 bg-lime text-dark-green font-bold text-lg px-10 py-4 rounded-full hover:bg-lime-300 active:scale-95 transition-all shadow-lg"
          >
            Create your Linktree
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
