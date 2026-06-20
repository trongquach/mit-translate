import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mít-Translate — Nghe · Hiểu · Kết nối",
    template: "%s | Mít-Translate",
  },
  description:
    "Nền tảng dịch thuật AI và tóm tắt cuộc họp thông minh. Dịch 100+ ngôn ngữ, transcribe và tóm tắt cuộc họp online trong vài giây.",
  keywords: ["dịch thuật AI", "tóm tắt cuộc họp", "transcription", "translation", "meeting summary"],
  authors: [{ name: "Mít-Translate Team" }],
  openGraph: {
    title: "Mít-Translate — AI Translation & Meeting Summary",
    description: "Dịch thuật thông minh & tóm tắt cuộc họp real-time",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
