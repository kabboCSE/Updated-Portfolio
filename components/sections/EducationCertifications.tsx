"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, ArrowUpRight, Quote } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, ACHIEVEMENTS } from "@/lib/data";

export const EducationCertifications = () => {
  return (
    <section
      aria-labelledby="credentials-heading"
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
              04 / Background
            </span>
            <h2
              id="credentials-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)]"
            >
              Education &amp; Credentials
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
            Academic grounding in Computer Science paired with specialized
            training in QA, cybersecurity, and full-stack engineering.
          </p>
        </motion.div>

        {/* Two-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
          {/* Education Column (6 cols) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-2.5 mb-6">
              <GraduationCap size={18} className="text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Academic Education
              </h3>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="surface-panel-interactive rounded-2xl p-6"
                >
                  <div className="flex items-start justify-between gap-4 mb-2.5">
                    <h4 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)] leading-snug">
                      {edu.degree}
                    </h4>
                    <span className="font-mono-tech text-xs px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] shrink-0">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-4">
                    {edu.institution}
                  </p>
                  <span className="inline-block font-mono-tech text-xs text-[var(--text-muted)] px-2.5 py-1 rounded-md bg-[var(--bg-canvas)]/80 border border-[var(--border-subtle)]">
                    {edu.result}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column (6 cols) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-2.5 mb-6">
              <Award size={18} className="text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Certifications
              </h3>
            </div>

            <div className="surface-panel rounded-2xl divide-y divide-[var(--border-subtle)] overflow-hidden">
              {CERTIFICATIONS.map((cert, index) => {
                const content = (
                  <div className="p-6 flex items-start justify-between gap-4 hover:bg-[var(--bg-surface-hover)] transition-colors group">
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-1.5">
                        {cert.name}
                      </h4>
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                        <span>{cert.issuer}</span>
                        <span className="text-[var(--border-strong)]" aria-hidden="true">
                          /
                        </span>
                        <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                          {cert.year}
                        </span>
                      </div>
                    </div>

                    {cert.link && (
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:border-[var(--accent-border)] transition-colors shrink-0 mt-0.5">
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                );

                return (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                  >
                    {cert.link ? (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Editorial Philosophy Pull-Quote */}
        {ACHIEVEMENTS && ACHIEVEMENTS.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="surface-panel rounded-2xl p-8 sm:p-10 border-l-2 border-l-[var(--accent)]"
          >
            {ACHIEVEMENTS.map((ach, index) => (
              <div key={index} className="max-w-3xl">
                <div className="flex items-center gap-2.5 mb-4">
                  <Quote size={16} className="text-[var(--accent)]" aria-hidden="true" />
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                    {ach.title}
                  </span>
                </div>
                <blockquote className="font-display text-xl sm:text-2xl text-[var(--text-primary)] leading-relaxed font-medium">
                  &ldquo;{ach.description}&rdquo;
                </blockquote>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
