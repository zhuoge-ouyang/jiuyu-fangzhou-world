import type { Metadata, Viewport } from "next";
import "./globals.css";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const publicSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://jiuyu-fangzhou-world-2026.yummy-flute-5286.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl),
  title: "九域方舟 · 世界观设定集",
  description:
    "世界树、九元素大陆与方舟堡的奇幻塔防史诗。阅读三界历史、九位英雄与九座大陆的完整设定。",
  applicationName: "九域方舟",
  openGraph: {
    title: "九域方舟 · 世界观设定集",
    description: "当世界树濒临枯萎，一座城堡醒了过来。",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: `${publicBasePath}/og.png`,
        width: 1731,
        height: 909,
        alt: "九域方舟世界观设定集",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "九域方舟 · 世界观设定集",
    description: "世界树、九元素大陆与方舟堡的奇幻塔防史诗。",
    images: [`${publicBasePath}/og.png`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0e14",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
