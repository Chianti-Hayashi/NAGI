import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "NAGI | 静寂を選ぶキャンプ場ナビゲーション",
  description: "都会のノイズを離れ、静けさと自然への没入を選ぶキャンプ場ナビゲーション。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
