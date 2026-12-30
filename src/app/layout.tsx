import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Syane Beauty Bar — Ladies-Only Hair, Lash & Nail Bar | Cikarang Selatan",
  description:
    "Syane Beauty Bar di Ruko La Fenza, Villa Mutiara Cikarang. Ladies-only beauty bar dengan rating 4.9 dari 956 ulasan Google untuk Hair, Eyelash, dan Nail Art.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="no-scrollbar">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-alabaster text-plum antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
