import Link from "next/link";
import type { ComponentType } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/lib/site-config";

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

export function Footer() {
  return (
    <footer className="border-t border-ink-900/10 bg-ink-900 text-sand-200">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo mark="light" />
            <p className="mt-4 text-sm leading-relaxed text-sand-300/80">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {siteConfig.socials.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noreferrer"
                    className="flex size-9 items-center justify-center rounded-full border border-sand-50/15 text-sand-200 transition-colors hover:border-clay-400 hover:text-clay-400"
                  >
                    {Icon ? <Icon className="size-4" /> : null}
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-sand-300/60">
              Explore
            </p>
            <ul className="space-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sand-200/90 transition-colors hover:text-clay-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-sand-300/60">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-sand-200/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-clay-400" />
                <span>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-clay-400" />
                <a href={siteConfig.phoneHref} className="hover:text-clay-400">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-clay-400" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-clay-400"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-sand-300/60">
              Affiliation
            </p>
            <p className="text-sm text-sand-200/90">
              Proud housing partner of{" "}
              <a
                href={siteConfig.affiliation.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-clay-400 hover:underline"
              >
                {siteConfig.affiliation.name}
              </a>
              , {siteConfig.affiliation.blurb.toLowerCase()}.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-sand-50/10 pt-8 text-xs text-sand-300/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Operation Oasis. All rights reserved.
          </p>
          <p>
            Operation Oasis provides sober living housing and is not a
            licensed medical or clinical treatment provider. Clinical care is
            provided by Glass House Recovery.
          </p>
        </div>
      </Container>
    </footer>
  );
}
