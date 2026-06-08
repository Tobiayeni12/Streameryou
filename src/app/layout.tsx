import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Streamer University Command Center",
  description: "Internal Administration System — Class of 2026",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Playfair+Display:wght@400;600;700;900&family=IBM+Plex+Mono:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full" style={{ backgroundColor: '#F7F2E8', fontFamily: 'IBM Plex Mono, monospace' }}>
        {children}
      </body>
    </html>
  );
}
