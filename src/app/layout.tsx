import type { Metadata } from "next";
import { Cinzel, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import GuildHeader from "@/components/layout/GuildHeader";
import GuildFooter from "@/components/layout/GuildFooter";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "研磨ギルド「鏡面への道」",
  description: "職人の技術可視化とスポット依頼のためのコミュニティプラットフォーム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${cinzel.variable} ${notoSansJP.variable}`}>
        <div className="min-h-screen flex flex-col">
          <GuildHeader />
          <main className="flex-1">
            {children}
          </main>
          <GuildFooter />
        </div>
      </body>
    </html>
  );
}
