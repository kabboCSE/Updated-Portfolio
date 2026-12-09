"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";

export const BentoProjects = () => {
  return (
    <section
      aria-labelledby="projects-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 editorial-divider"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] block mb-3">
              03 / Selected Work
            </span>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)]"
            >
              Featured Projects
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
            Automation frameworks, API test suites, load benchmarks, and mobile
            end-to-end validation built for real-world reliability.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => {
            const isFeatured = index === 0;
            const hasExternalLink = Boolean(project.link && project.link !== "#");
            const projectNumber = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={cn(
                  "surface-panel-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden",
                  isFeatured && "md:col-span-2 lg:col-span-2 border-[var(--accent-border)]/60"
                )}
              >
                {/* Top Metadata Row */}
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {projectNumber}
                      </span>
                      {isFeatured && (
                        <span className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                          Featured
                        </span>
                      )}
                    </div>

                    {hasExternalLink ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
                      >
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)]"
                        aria-hidden="true"
                      >
                        <FolderGit2 size={15} />
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3
                    className={cn(
                      "font-display font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-200 mb-3",
                      isFeatured ? "text-2xl sm:text-3xl" : "text-xl"
                    )}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={cn(
                      "text-[var(--text-secondary)] leading-relaxed mb-8",
                      isFeatured ? "text-sm sm:text-base max-w-2xl" : "text-sm"
                    )}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                  {project.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-canvas)]/80 text-[var(--text-secondary)] border border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
