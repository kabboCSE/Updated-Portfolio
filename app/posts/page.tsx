import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { getSortedPostsData } from "@/lib/posts";
import { PostCard } from "@/components/sections/PostCard";

export const metadata = {
  title: "Articles | Md. Shahriar Kabbo",
  description:
    "Technical guides, QA methodologies, and insights on software testing, automation, and web engineering.",
};

export default function PostsPage() {
  const posts = getSortedPostsData();

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#34d399]/25 selection:text-[#f4f3ef]">
      {/* Subtle architectural grid */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-editorial-grid opacity-70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% -10%, rgba(52, 211, 153, 0.08), transparent 70%)",
          }}
        />
      </div>

      <Navbar />

      <main className="relative z-10 pt-32 sm:pt-36 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors mb-10 group"
        >
          <ArrowLeft
            size={15}
            className="group-hover:-translate-x-1 transition-transform"
            aria-hidden="true"
          />
          Back to portfolio
        </Link>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-12 border-b border-[var(--border-subtle)]">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] block mb-3">
              Writings &amp; Notes
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--text-primary)] tracking-tight">
              Articles
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
            Practical guides and technical reflections on software quality
            assurance, test automation, APIs, and modern engineering workflows.
          </p>
        </header>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 surface-panel rounded-2xl">
            <p className="text-[var(--text-muted)] text-base">
              No articles published yet. Stay tuned.
            </p>
          </div>
        )}
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
