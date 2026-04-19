import Link from "next/link";
import { Menu, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/custom", label: "На заказ" },
  { href: "/#contacts", label: "Контакты" },
];

export function SiteHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_88%,transparent)] backdrop-blur-md",
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="group flex flex-col leading-tight">
          <span className="font-display text-lg font-semibold tracking-wide text-[var(--foreground)] sm:text-xl">
            {SITE_NAME}
          </span>
          <span className="text-xs text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]">
            металлоконструкции • сварка • монтаж
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] hover:text-[var(--foreground)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${CONTACT_PHONE_TEL}`}
            className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-[var(--foreground)] sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden />
            {CONTACT_PHONE_DISPLAY}
          </a>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/catalog">Каталог</Link>
          </Button>

          <details className="relative md:hidden">
            <summary className="list-none [&::-webkit-details-marker]:hidden">
              <Button variant="outline" size="icon" aria-label="Открыть меню">
                <Menu className="h-5 w-5" />
              </Button>
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-lg border border-[var(--border)] bg-[var(--card)] p-2 shadow-xl">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="mt-1 block rounded-md px-3 py-2 text-sm font-semibold text-[var(--accent)]"
              >
                Позвонить
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
