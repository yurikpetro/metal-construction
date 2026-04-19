import Link from "next/link";

import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, SITE_NAME, TELEGRAM_URL, WHATSAPP_URL } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer id="contacts" className="border-t border-[var(--border)] bg-[var(--industrial)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold tracking-wide">{SITE_NAME}</h2>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted-foreground)]">
            Производим металлоконструкции для капремонта многоквартирных домов и частного строительства: двери,
            заборы, ограждения кровли и нестандартные изделия по проекту.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <a className="font-semibold text-[var(--accent)] hover:underline" href={`tel:${CONTACT_PHONE_TEL}`}>
              {CONTACT_PHONE_DISPLAY}
            </a>
            <span className="text-[var(--muted-foreground)]">•</span>
            <a className="text-[var(--foreground)] hover:underline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a className="text-[var(--foreground)] hover:underline" href={TELEGRAM_URL} target="_blank" rel="noreferrer">
              Telegram
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm">
          <div className="aspect-[16/10] w-full">
            {process.env.NEXT_PUBLIC_MAP_EMBED_URL ? (
              <iframe
                title="Карта"
                src={process.env.NEXT_PUBLIC_MAP_EMBED_URL}
                className="h-full w-full"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-2 bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-6 text-center text-sm text-[var(--muted-foreground)]">
                Адрес производства и выезд на замер — по согласованию. Свяжитесь по телефону или в мессенджере.
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] py-6 text-center text-xs text-[var(--muted-foreground)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4">
          <span>© {new Date().getFullYear()} {SITE_NAME}</span>
          <span className="hidden sm:inline">·</span>
          <Link className="hover:text-[var(--foreground)]" href="/catalog">
            Каталог
          </Link>
          <Link className="hover:text-[var(--foreground)]" href="/custom">
            Индивидуальный заказ
          </Link>
        </div>
      </div>
    </footer>
  );
}
