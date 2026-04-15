import type { Metadata } from "next";
import { Figtree, Lato } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "ＫＡＰڑا",
  description: "Welcome to the grey area between fashion and streetwear.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${lato.variable}`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="152x152" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="120x120" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="76x76" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="60x60" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon.svg" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <meta name="apple-mobile-web-app-title" content="ＫＡＰڑا" />
        <meta name="application-name" content="ＫＡＰڑا" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-tileImage" content="/favicon.svg" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className="antialiased min-h-screen flex flex-col font-sans bg-black text-[#a9a9a9]">
        {children}
      </body>
    </html>
  );
}
