import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";

import "../../app/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/src/navigation";

type Locale = (typeof routing.locales)[number];

// 動的なメタデータ設定 (オプション)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "ja"
        ? "森田 みなみ | ポートフォリオ"
        : "Minami Morita | Portfolio",
    description: "Front-end Engineer based in Utah",
    icons: {
      icon: "/icon.svg",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // 1. URL パラメータから locale を取得 (Next.js 15+ では await が必要)
  const { locale } = await params;

  // 2. サポート外の言語なら 404 を出す
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // 3. サーバー側でその言語用の JSON メッセージを読み込む
  const messages = await getMessages({ locale });

  return (
    <html lang={locale}>
      {/* ja 固定ではなく動的に設定 */}
      <body>
        <Analytics />
        {/* messages を渡すことで、Header や Footer 内の useTranslations が動くようになります */}
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
