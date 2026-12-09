import React from "react";
import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { getPostData } from "@/lib/posts";

export default async function PostDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostData(slug);

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#34d399]/25 selection:text-[#f4f3ef]">
      {/* Subtle architectural grid */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-editorial-grid opacity-60" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-32 sm:pt-36 pb-20 px-4 sm:px-6">
        <article className="max-w-3xl mx-auto">
          <Link
            href="/posts"
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors mb-10 group"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
              aria-hidden="true"
            />
            Back to all articles
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono-tech">
                <Calendar size={13} className="text-[var(--accent)]" aria-hidden="true" />
                {format(new Date(post.date), "MMMM dd, yyyy")}
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 tracking-tight leading-[1.12]">
              {post.title}
            </h1>

            {/* Cover Image */}
            <div className="relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-auto object-contain max-h-[560px] mx-auto"
              />
            </div>
          </header>

          {/* Article Body */}
          <div className="custom-markdown">
            <div dangerouslySetInnerHTML={{ __html: post.contentHtml || "" }} />
          </div>

          <style
            dangerouslySetInnerHTML={{
              __html: `
                .custom-markdown h2 { color: var(--text-primary); font-family: var(--font-display); font-weight: 700; font-size: 1.75rem; margin-top: 2.75rem; margin-bottom: 1rem; letter-spacing: -0.02em; line-height: 1.25; }
                .custom-markdown h3 { color: var(--text-primary); font-family: var(--font-display); font-weight: 600; font-size: 1.35rem; margin-top: 2rem; margin-bottom: 0.75rem; }
                .custom-markdown p { color: var(--text-secondary); font-size: 1.0625rem; line-height: 1.85; margin-bottom: 1.4rem; }
                .custom-markdown strong { color: var(--text-primary); font-weight: 600; }
                .custom-markdown ul, .custom-markdown ol { padding-left: 1.5rem; margin-bottom: 1.5rem; color: var(--text-secondary); }
                .custom-markdown ul { list-style-type: disc; }
                .custom-markdown ol { list-style-type: decimal; }
                .custom-markdown li { margin-bottom: 0.5rem; line-height: 1.75; }
                .custom-markdown blockquote { border-left: 2px solid var(--accent); padding-left: 1.25rem; margin: 1.75rem 0; color: var(--text-primary); font-style: italic; }
                .custom-markdown code { font-family: var(--font-mono); background: var(--accent-soft); color: var(--accent); padding: 0.15rem 0.4rem; border-radius: 0.375rem; font-size: 0.875rem; border: 1px solid var(--accent-border); }
                .custom-markdown pre { background: var(--bg-surface) !important; border: 1px solid var(--border-subtle); border-radius: 0.875rem; padding: 1.25rem 1.5rem; margin: 2rem 0; overflow-x: auto; }
                .custom-markdown pre code { background: transparent; color: var(--text-primary); border: none; padding: 0; }
                .custom-markdown a { color: var(--accent); text-decoration: none; border-bottom: 1px solid var(--accent-border); transition: border-color 0.2s; }
                .custom-markdown a:hover { border-bottom-color: var(--accent); }
              `,
            }}
          />
        </article>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
