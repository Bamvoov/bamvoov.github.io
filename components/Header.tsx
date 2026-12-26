"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { PixelCartridge, PixelCursor } from "./PixelSprites";

type HeaderProps = {
  theme?: "light" | "dark";
  setTheme?: (t: "light" | "dark") => void;
};

const NAV_ITEMS = [
  { label: "about", href: "/#about", match: "/#about" },
  { label: "projects", href: "/#projects", match: "/#projects" },
  { label: "blog", href: "/blog", match: "/blog" },
  { label: "contact", href: "/#contact", match: "/#contact" },
];

export default function Header({ theme, setTheme }: HeaderProps) {
  const router = useRouter();
  const pathname = router?.pathname || "/";

  return (
    <header className="sticky top-0 z-50 bg-bg-1 border-b-2 border-border-strong">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-y-2 gap-x-4 font-pixel text-xs uppercase">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-text-color hover:text-accent"
        >
          <PixelCartridge className="w-4 h-4 text-accent" />
          <span className="font-bold tracking-wider">satvik</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="order-3 w-full sm:order-2 sm:w-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-muted border-t border-bg-3 pt-2 sm:border-t-0 sm:pt-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.match === "/blog"
                ? pathname.startsWith("/blog")
                : pathname === item.match;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group inline-flex items-center gap-1 ${
                  isActive
                    ? "text-accent font-bold"
                    : "text-muted hover:text-text-color"
                }`}
              >
                <PixelCursor
                  className={`w-2 h-2.5 text-accent ${
                    isActive
                      ? "inline-block"
                      : "hidden group-hover:inline-block"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="order-2 sm:order-3 flex items-center">
          {setTheme && (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="px-2 py-1 border-2 border-border-strong bg-bg-2 text-text-color hover:bg-text-color hover:text-bg-1 font-pixel text-[11px] uppercase cursor-pointer"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? "light" : "dark"}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
