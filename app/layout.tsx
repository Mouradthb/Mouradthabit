import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { BackgroundDecorations } from "@/components/BackgroundDecorations";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mourad Thabit | Product Builder",
  description:
    "Portfolio one-page de Mourad Thabit, Product Builder spécialisé en workflow automation et SaaS solutions.",
  openGraph: {
    title: "Mourad Thabit | Product Builder",
    description:
      "Portfolio one-page de Mourad Thabit, Product Builder spécialisé en workflow automation et SaaS solutions.",
    type: "website",
  },
  icons: {
    icon: '/mourad-photo-hero.png',
    shortcut: '/mourad-photo-hero.png',
    apple: '/mourad-photo-hero.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/favicon-32x32.png" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className="min-h-full bg-[color:var(--color-bg)] text-[color:var(--color-text-primary)]">
        <BackgroundDecorations />
        {children}
      </body>
    </html>
  );
}
