import type { Metadata } from "next";
import { IBM_Plex_Mono, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "micro-tools",
  description:
    "A clean landing page for lightweight online utilities like word counters, password generators, and text tools.",
  icons: {
    icon: "/micro-tools-logo.svg",
    shortcut: "/micro-tools-logo.svg",
    apple: "/micro-tools-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${plexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
