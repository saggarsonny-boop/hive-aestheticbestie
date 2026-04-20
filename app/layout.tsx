import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HiveAestheticBestie — Instant aesthetic label",
  description: "HiveAestheticBestie — instant aesthetic label, palette, and vibe card. Free forever.",
  icons: { icon: '/icon.svg' },
  openGraph: { title: "HiveAestheticBestie", description: "Instant aesthetic label, palette, and vibe card." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer className="site-footer">
          <p>No ads. No investors. No agenda.</p>
          <p>Free at the base tier, forever.</p>
        </footer>
      </body>
    </html>
  );
}