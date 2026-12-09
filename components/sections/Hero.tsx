"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Camera,
  MapPin,
  Monitor,
  Music,
  Terminal,
  Zap,
} from "lucide-react";
import { PROFILE, QA_JOKES } from "@/lib/data";

const INTEREST_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Camera,
  Monitor,
  Music,
  Zap,
  Terminal,
  BookOpen,
};

export const Hero = () => {
  const [toast, setToast] = useState<{
    message: string;
    position: "left" | "right";
    top: string;
  } | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handlePhotoHover = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    const randomJoke = QA_JOKES[Math.floor(Math.random() * QA_JOKES.length)];
    const positions: ("left" | "right")[] = ["left", "right"];
    const randomPosition = positions[Math.floor(Math.random() * positions.length)];
    const randomTop = `${Math.floor(Math.random() * 60) + 20}%`;

    setToast({ message: randomJoke, position: randomPosition, top: randomTop });

    timeoutRef.current = setTimeout(() => {
      setToast(null);
    }, 2200);
  };

  const getToastVariants = (position: "left" | "right") => {
    if (position === "left") {
      return {
        initial: { x: -48, opacity: 0 },
        animate: { x: 24, opacity: 1 },
        exit: { x: -48, opacity: 0 },
      };
    }
    return {
      initial: { x: 48, opacity: 0 },
      animate: { x: -24, opacity: 1 },
      exit: { x: 48, opacity: 0 },
    };
  };

  return (
    <section
      aria-label="Introduction"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Asymmetric Editorial 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Narrative & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status / Role Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] mb-7">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
              </span>
              <span className="font-mono-tech text-xs tracking-wide text-[var(--accent)] uppercase">
                {PROFILE.role} · MERN Stack
              </span>
            </div>

            {/* Display Heading */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.06] mb-6">
              {PROFILE.name}
            </h1>

            {/* Editorial Lead Summary */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">
              {PROFILE.summary}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[var(--text-primary)] text-[#0a0b0d] text-sm font-semibold tracking-tight hover:bg-[var(--accent)] transition-colors duration-200"
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                Download Resume
              </a>

              <Link
                href="/posts"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl surface-panel-interactive text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                Read Articles
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                Selected Work
              </a>
            </div>

            {/* Quiet Metadata Strip */}
            <div className="w-full pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-[var(--accent)]" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs">
                <Briefcase size={14} className="text-[var(--accent)]" aria-hidden="true" />
                Nearly 2 Years in QA &amp; Web Testing
              </span>
            </div>
          </motion.div>

          {/* Right Column — Editorial Portrait + Quick Specs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Portrait Frame (preserves interactive QA joke hover easter egg) */}
            <div
              onMouseEnter={handlePhotoHover}
              className="surface-panel rounded-3xl p-3 group relative overflow-hidden"
            >
              <div className="relative aspect-[4/4.3] w-full rounded-2xl overflow-hidden bg-[var(--bg-elevated)]">
                <img
                  src={PROFILE.profileImage}
                  alt={`Portrait of ${PROFILE.name}`}
                  className="w-full h-full object-cover object-top grayscale-[0.15] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d]/80 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Bottom overlay badge inside frame */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#0a0b0d]/75 backdrop-blur-md border border-[var(--border-subtle)]">
                  <div className="flex flex-col">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                      Experience
                    </span>
                    <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      ~2 Years · Production QA
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                    Hover me
                  </span>
                </div>
              </div>
            </div>

            {/* Compact Interests Strip */}
            <div className="grid grid-cols-2 gap-2.5">
              {PROFILE.interests.map((interest) => {
                const IconComponent = INTEREST_ICONS[interest.icon] || Zap;
                return (
                  <div
                    key={interest.label}
                    className="surface-panel rounded-xl px-3.5 py-3 flex items-center gap-2.5"
                  >
                    <IconComponent
                      size={15}
                      className="text-[var(--accent)] shrink-0"
                    />
                    <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] truncate">
                      {interest.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* QA Joke Hover Toast (z-50 keeps custom cursor z-[9999] on top) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.message}
            initial={getToastVariants(toast.position).initial}
            animate={getToastVariants(toast.position).animate}
            exit={getToastVariants(toast.position).exit}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed z-50 pointer-events-none hidden md:block"
            style={{
              top: toast.top,
              transform: "translateY(-50%)",
              ...(toast.position === "left" ? { left: 0 } : { right: 0 }),
            }}
          >
            <div className="surface-panel px-5 py-4 rounded-2xl max-w-[300px] border-[var(--accent-border)] shadow-2xl">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                  QA Log
                </span>
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-snug">
                {toast.message}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
