import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "九溪 · 龙井 · 十里琅珰 · 梅家坞 徒步路线",
  description: "一条穿过溪流、茶村和山脊的杭州经典周末徒步路线。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
