import Link from "next/link";
import { Gamepad2 } from "lucide-react";

const footerLinks = {
  browse: [
    { label: "2025 Releases", href: "/games/releases/2025" },
    { label: "2026 Releases", href: "/games/releases/2026" },
    { label: "2027 Releases", href: "/games/releases/2027" },
    { label: "Most Anticipated", href: "/games/most-anticipated" },
  ],
  categories: [
    { label: "Action", href: "/games?genre=Action" },
    { label: "RPG", href: "/games?genre=RPG" },
    { label: "Shooter", href: "/games?genre=Shooter" },
    { label: "Adventure", href: "/games?genre=Adventure" },
  ],
  about: [
    { label: "About Releaseya", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy-deep">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold">
              <Gamepad2 className="h-5 w-5 text-violet" />
              <span className="font-display">
                Release<span className="text-violet">ya</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-muted">
              The cleanest, fastest game release calendar on the internet. Know
              before it drops.
            </p>
          </div>

          {/* Browse */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              Browse
            </h3>
            <ul className="space-y-2">
              {footerLinks.browse.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-violet"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              Genres
            </h3>
            <ul className="space-y-2">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-violet"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              About
            </h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-violet"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Releaseya. All rights reserved.</p>
          <p className="mt-1">
            Game data sourced from public information. Ratings from Steam, Metacritic, and Google.
          </p>
        </div>
      </div>
    </footer>
  );
}
