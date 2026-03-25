import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Releaseya — Game Release Schedule & Discovery",
    template: "%s | Releaseya",
  },
  description:
    "The ultimate game release calendar for 2025, 2026 & 2027. Track upcoming releases, discover hidden gems, and never miss a drop.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://releaseya.com"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Releaseya",
    title: "Releaseya — Game Release Schedule & Discovery",
    description:
      "The ultimate game release calendar for 2025, 2026 & 2027. Track upcoming releases, discover hidden gems, and never miss a drop.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Releaseya — Game Release Schedule & Discovery",
    description:
      "The ultimate game release calendar for 2025, 2026 & 2027. Track upcoming releases, discover hidden gems, and never miss a drop.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${syne.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
