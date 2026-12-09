"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";
import { Skill } from "@/lib/types";

const SKILL_GROUPS: {
  id: NonNullable<Skill["category"]>;
  index: string;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "qa",
    index: "01",
    title: "Quality Assurance",
    subtitle: "Structured verification across functional, API, and performance layers.",
  },
  {
    id: "automation",
    index: "02",
    title: "Automation & Tooling",
    subtitle: "Repeatable test suites, load diagnostics, and defect workflows.",
  },
  {
    id: "engineering",
    index: "03",
    title: "Engineering & MERN",
    subtitle: "Full-stack web development, scripting, and database foundations.",
  },
];

export const TechStack = () => {
  return (
    <section
      aria-labelledby="skills-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 editorial-divider"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] block mb-3">
              01 / Capabilities
            </span>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)]"
            >
              Testing &amp; Engineering Stack
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
            Bridging rigorous quality assurance practices with modern full-stack
            web development and browser automation.
          </p>
        </motion.div>

        {/* 3-Column Categorized Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const items = SKILLS.filter((s) => s.category === group.id);

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: groupIdx * 0.08 }}
                className="surface-panel rounded-2xl p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-baseline justify-between gap-4 pb-5 mb-6 border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mb-1.5">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)] shrink-0">
                    {group.index}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2.5 mt-auto">
                  {items.map((skill) => {
                    const IconComponent = skill.icon;
                    return (
                      <li
                        key={skill.name}
                        className="group/item inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--bg-canvas)]/70 border border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)] transition-colors duration-200"
                      >
                        <IconComponent
                          size={15}
                          className="text-[var(--text-muted)] group-hover/item:text-[var(--accent)] transition-colors duration-200 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] group-hover/item:text-[var(--text-primary)] transition-colors">
                          {skill.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
