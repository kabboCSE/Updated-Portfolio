"use client";

import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";

const getInitials = (name: string) => name.charAt(0).toUpperCase();

export const ExperienceTimeline = () => {
  return (
    <section
      aria-labelledby="experience-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 editorial-divider"
    >
      <div className="mx-auto max-w-6xl">
        {/* Asymmetric Split Layout: Sticky Header + Detailed Roles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 lg:sticky lg:top-28 self-start"
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] block mb-3">
              02 / Experience
            </span>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-4"
            >
              Work History
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Hands-on quality assurance across Shopify e-commerce apps, travel
              platforms, and enterprise ERP suites in Agile product teams.
            </p>
          </motion.div>

          {/* Right Experience Column */}
          <div className="lg:col-span-8 space-y-6">
            {EXPERIENCE.map((exp, index) => (
              <motion.article
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="surface-panel-interactive rounded-2xl p-6 sm:p-8"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[var(--text-primary)] p-2 flex items-center justify-center shrink-0 overflow-hidden border border-[var(--border-strong)]">
                      {exp.logo ? (
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      ) : exp.icon ? (
                        <exp.icon size={24} className="text-[#0a0b0d]" />
                      ) : (
                        <span className="font-display font-bold text-lg text-[#0a0b0d]">
                          {getInitials(exp.company)}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)] leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center self-start sm:self-center px-3 py-1.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] font-mono-tech text-xs text-[var(--accent)] whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {/* Achievements List */}
                <ul className="space-y-3.5">
                  {exp.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
