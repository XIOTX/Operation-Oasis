"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { clsx } from "clsx";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    // Note: backdrop-blur lives on the inner bar, not <header> itself. A
    // backdrop-filter on an ancestor becomes the containing block for any
    // `fixed` descendant, which would otherwise collapse the mobile menu
    // panel below (it's positioned relative to the viewport, not the bar).
    <header className="sticky top-0 z-50 w-full">
      <div
        className={clsx(
          "w-full border-b border-ink-900/10 bg-sand-50/95 backdrop-blur-md transition-shadow duration-300",
          scrolled && "shadow-[0_1px_0_0_rgba(34,30,23,0.06)]"
        )}
      >
        <Container className="flex h-20 items-center justify-between">
          <Link href="/" aria-label="Operation Oasis home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "text-sm font-medium transition-colors hover:text-clay-600",
                    active ? "text-clay-600" : "text-ink-800"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 text-sm font-medium text-ink-800 hover:text-clay-600"
            >
              <Phone className="size-4" />
              {siteConfig.phone}
            </a>
            <Button href={siteConfig.ctaPrimary.href} size="md">
              {siteConfig.ctaPrimary.label}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-full p-2 text-ink-900 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </Container>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-ink-900/10 bg-sand-50 lg:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "rounded-lg px-3 py-3 text-base font-medium transition-colors",
                  pathname === item.href
                    ? "bg-sand-200 text-clay-600"
                    : "text-ink-800 hover:bg-sand-200"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3 px-3">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 text-sm font-medium text-ink-800"
              >
                <Phone className="size-4" />
                {siteConfig.phone}
              </a>
              <Button href={siteConfig.ctaPrimary.href} className="w-full">
                {siteConfig.ctaPrimary.label}
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
