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
  title: "Kapra Store",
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
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <title>ＫＡＰڑا</title>
      </head>
      <body className="antialiased min-h-screen flex flex-col font-sans bg-black text-[#a9a9a9]">
        {children}
      </body>
    </html>
  );
}
