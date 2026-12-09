"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: isHomePage ? "#home" : "/#home", label: "About" },
    { href: isHomePage ? "#stack" : "/#stack", label: "Skills" },
    { href: isHomePage ? "#work" : "/#work", label: "Experience" },
    { href: isHomePage ? "#projects" : "/#projects", label: "Projects" },
    { href: isHomePage ? "#education" : "/#education", label: "Credentials" },
    { href: "/posts", label: "Articles", isRoute: true },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 sm:pt-5"
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto max-w-6xl rounded-2xl px-5 sm:px-6 h-14 sm:h-16 flex items-center justify-between transition-all duration-300",
          scrolled
            ? "glass-nav"
            : "bg-[var(--bg-canvas)]/60 backdrop-blur-md border border-[var(--border-subtle)]"
        )}
      >
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-visible:outline-none"
          aria-label="Md. Shahriar Kabbo — Home"
        >
          <span
            className="w-2 h-2 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-125"
            aria-hidden="true"
          />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            kabbo<span className="text-[var(--accent)]">.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = link.isRoute && pathname.startsWith("/posts");
            const LinkComponent = link.isRoute ? Link : "a";

            return (
              <LinkComponent
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-[var(--accent)] bg-[var(--accent-soft)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]"
                )}
              >
                {link.label}
              </LinkComponent>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href={isHomePage ? "#contact" : "/#contact"}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-[var(--text-primary)] text-[#0a0b0d] hover:bg-[var(--accent)] transition-colors duration-200"
          >
            Let&apos;s Talk
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[var(--text-primary)] hover:bg-white/[0.06] transition-colors"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden mx-auto max-w-6xl mt-2.5 p-3 rounded-2xl glass-nav flex flex-col gap-1"
          >
            {navLinks.map((link) => {
              const LinkComponent = link.isRoute ? Link : "a";
              return (
                <LinkComponent
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 rounded-xl text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.05] transition-colors"
                >
                  {link.label}
                </LinkComponent>
              );
            })}
            <a
              href={isHomePage ? "#contact" : "/#contact"}
              onClick={() => setIsOpen(false)}
              className="mt-1 px-4 py-3 rounded-xl text-base font-semibold text-center bg-[var(--text-primary)] text-[#0a0b0d] hover:bg-[var(--accent)] transition-colors"
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
