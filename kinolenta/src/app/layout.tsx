import type { Metadata, Viewport } from "next";
import { Golos_Text, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TabBar } from "@/components/layout/TabBar";
import { THEME_SCRIPT } from "@/lib/theme";
import "@/styles/globals.css";

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["cyrillic", "latin"],
});

const sofia = Sofia_Sans_Extra_Condensed({
  variable: "--font-sofia",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: { default: "КиноЛента: фильмы и сериалы", template: "%s | КиноЛента" },
  description: "Каталог фильмов и сериалов: рейтинги, трейлеры и личный список «Буду смотреть».",
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      data-theme="dark"
      className={`${golos.variable} ${sofia.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <TabBar />
      </body>
    </html>
  );
}
