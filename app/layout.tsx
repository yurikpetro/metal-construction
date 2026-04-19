import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { Toaster } from "sonner";

import { FavoritesProvider } from "@/components/favorites-provider";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

import "./globals.css";

const display = Oswald({
  subsets: ["latin", "cyrillic-ext"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const sans = Inter({
  subsets: ["latin", "cyrillic-ext"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${SITE_NAME} — металлоконструкции для ЖК и частного строительства`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: `${SITE_NAME} — металлоконструкции`,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — металлоконструкции`,
    description: SITE_DESCRIPTION,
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
    <html lang="ru" className={`${display.variable} h-full`}>
      <body className={`${sans.className} min-h-full bg-[var(--background)] antialiased`}>
        <FavoritesProvider>
          {children}
          <Toaster richColors position="top-center" />
        </FavoritesProvider>
      </body>
    </html>
  );
}
