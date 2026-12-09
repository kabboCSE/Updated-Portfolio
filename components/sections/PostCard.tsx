import React from "react";
import Link from "next/link";
import { Calendar, ArrowUpRight } from "lucide-react";
import { format } from "date-fns";
import { Post } from "@/lib/posts";

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <Link href={`/posts/${post.slug}`} className="group block h-full">
      <article className="surface-panel-interactive rounded-2xl overflow-hidden h-full flex flex-col">
        {/* Cover Image */}
        <div className="relative h-48 w-full overflow-hidden bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d]/70 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] mb-3">
            <span className="inline-flex items-center gap-1.5 font-mono-tech">
              <Calendar size={12} className="text-[var(--accent)]" aria-hidden="true" />
              {format(new Date(post.date), "MMM dd, yyyy")}
            </span>
            <ArrowUpRight
              size={15}
              className="text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              aria-hidden="true"
            />
          </div>

          <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)] mb-2.5 group-hover:text-[var(--accent)] transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>

          <p className="text-sm text-[var(--text-secondary)] mb-5 line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-md bg-[var(--bg-canvas)]/80 border border-[var(--border-subtle)] text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
};
