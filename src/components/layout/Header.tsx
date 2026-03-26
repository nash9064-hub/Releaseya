"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Sun, Moon, ChevronDown, Gamepad2, Film, Music } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

const gamesDropdown = [
  { label: "2025 Releases", href: "/games/releases/2025", desc: "With ratings" },
  { label: "2026 Releases", href: "/games/releases/2026", desc: "Upcoming" },
  { label: "2027 Releases", href: "/games/releases/2027", desc: "Far future" },
  { label: "Top 10 Most Anticipated", href: "/games/most-anticipated", desc: "The hype list" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gamesOpen, setGamesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-navy-deep/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Gamepad2 className="h-6 w-6 text-violet" />
          <span className="font-display">
            Release<span className="text-violet">ya</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {/* Games dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setGamesOpen(true)}
            onMouseLeave={() => setGamesOpen(false)}
          >
            <Link
              href="/games"
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-card hover:text-violet"
            >
              Games
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {gamesOpen && (
              <div className="absolute left-0 top-full w-64 rounded-lg border border-border bg-navy p-2 shadow-xl">
                {gamesDropdown.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex flex-col rounded-md px-3 py-2 transition-colors hover:bg-card"
                    onClick={() => setGamesOpen(false)}
                  >
                    <span className="text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                    <span className="text-xs text-muted">{item.desc}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Coming soon items */}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground cursor-not-allowed">
              <Film className="h-3.5 w-3.5" />
              Movies
            </button>
            <div className="absolute left-1/2 top-full hidden -translate-x-1/2 rounded-md bg-card px-3 py-1.5 text-xs text-muted shadow-lg group-hover:block">
              Coming soon
            </div>
          </div>

          <div className="group relative">
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground cursor-not-allowed">
              <Music className="h-3.5 w-3.5" />
              Music
            </button>
            <div className="absolute left-1/2 top-full hidden -translate-x-1/2 rounded-md bg-card px-3 py-1.5 text-xs text-muted shadow-lg group-hover:block">
              Coming soon
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-muted hover:bg-card hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-muted hover:bg-card hover:text-foreground md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-border/50 bg-navy-deep md:hidden transition-all duration-300",
          mobileOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="space-y-1 px-4 py-4">
          <Link
            href="/games"
            className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-card"
            onClick={() => setMobileOpen(false)}
          >
            Games
          </Link>
          {gamesDropdown.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-6 py-2 text-sm text-muted hover:bg-card hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="px-3 py-2 text-sm text-muted-foreground">
            Movies — Coming soon
          </div>
          <div className="px-3 py-2 text-sm text-muted-foreground">
            Music — Coming soon
          </div>
        </div>
      </div>
    </header>
  );
}
