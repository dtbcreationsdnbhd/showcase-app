import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import LocaleLoadingProvider from "@/components/landing/LocaleLoading";
import SiteCursorGate from "@/components/landing/SiteCursorGate";
import { TelegramHrefProvider } from "@/components/landing/TelegramHref";
import ThemeRegistry from "@/components/ThemeRegistry";
import { listContactLinks, telegramHref } from "@/lib/contact-links";
import { getLocale } from "@/lib/get-locale";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const barlowSemiCondensed = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow-semi-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VISECONNECT",
  description:
    "Empower your business with next-gen AI-powered tools, video creation, and design assets. From creative content to automated workflows, we craft your vision for commercial success.",
  verification: {
    other: {
      "facebook-domain-verification": "ka1rgv2fc47sygceryq0dkzpi3ht99",
    },
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const telegram = telegramHref(await listContactLinks());

  return (
    <html
      lang={locale === "zh" ? "zh-Hans" : "en"}
      className={`${plusJakarta.variable} ${barlowSemiCondensed.variable} h-full antialiased`}
    >
      {locale === "zh" ? (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;600&display=swap"
          precedence="default"
        />
      ) : null}
      <body className={`${plusJakarta.className} min-h-full flex flex-col`}>
        <ThemeRegistry>
          <LocaleLoadingProvider>
            <TelegramHrefProvider href={telegram}>{children}</TelegramHrefProvider>
          </LocaleLoadingProvider>
        </ThemeRegistry>
        <SiteCursorGate />
      </body>
    </html>
  );
}
