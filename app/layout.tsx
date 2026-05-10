import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Makers — Marketing CRM",
  description: "에듀패커스 마케팅 대행사 CRM 샘플",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
