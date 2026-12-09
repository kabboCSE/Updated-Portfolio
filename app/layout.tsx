import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { CustomCursor } from "@/components/layout/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md. Shahriar Kabbo | SQA Engineer & Full-Stack Developer",
  description:
    "Portfolio of Md. Shahriar Kabbo — Junior SQA Engineer and MERN Stack Developer specializing in manual testing, API testing, Playwright automation, and full-stack web engineering.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark",
        spaceGrotesk.variable,
        plusJakarta.variable,
        jetbrainsMono.variable
      )}
      suppressHydrationWarning
    >
      <body
        className={cn(
          "bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased md:cursor-none"
        )}
        suppressHydrationWarning
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
