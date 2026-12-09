"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Check, Copy, Mail, Phone, MapPin } from "lucide-react";
import { CONTACT, PROFILE } from "@/lib/data";

export const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silently if clipboard API is unavailable
    }
  };

  return (
    <footer className="editorial-divider pt-24 pb-12 px-4 sm:px-6 bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Contact Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[var(--border-subtle)]">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] block mb-3">
              05 / Contact
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] leading-tight mb-4">
              Let&apos;s build &amp; ship reliable software.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed mb-8">
              Open to SQA Engineering, Test Automation, and Full-Stack MERN
              opportunities. Reach out directly by email or connect on LinkedIn
              and GitHub.
            </p>

            {/* Primary Email CTA + Copy Button */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[var(--text-primary)] text-[#0a0b0d] text-sm font-semibold hover:bg-[var(--accent)] transition-colors duration-200"
              >
                <Mail size={16} aria-hidden="true" />
                {CONTACT.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl surface-panel-interactive text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-[var(--accent)]" aria-hidden="true" />
                    <span className="text-[var(--accent)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Details & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:items-end">
            <div className="space-y-3 lg:text-right">
              <a
                href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Phone size={15} className="text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-tech">{CONTACT.phone}</span>
              </a>
              <div className="flex items-center lg:justify-end gap-2.5 text-sm text-[var(--text-muted)]">
                <MapPin size={15} className="text-[var(--accent)]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {CONTACT.socials.map((social) => (
                <SocialButton key={social.name} social={social} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-mono-tech uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

const SocialButton = ({ social }: { social: (typeof CONTACT.socials)[number] }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.name} (${CONTACT.handle})`}
      className="relative group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl surface-panel-interactive text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-strong)] font-mono-tech text-[11px] text-[var(--text-primary)] whitespace-nowrap pointer-events-none"
          >
            {CONTACT.handle}
          </motion.span>
        )}
      </AnimatePresence>

      <social.icon
        size={16}
        className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors"
        aria-hidden="true"
      />
      <span>{social.name}</span>
    </a>
  );
};
