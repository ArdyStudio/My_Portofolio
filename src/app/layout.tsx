import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Ardy Andhika Haydar | AI-Native Web Developer",
  description:
    "Portfolio of Ardy Andhika Haydar — AI-Native Web Developer, Teknik Informatika student at Universitas Esa Unggul.",
  openGraph: {
    title: "Ardy Andhika Haydar | AI-Native Web Developer",
    description:
      "Intelligent web ecosystems at the intersection of clean code and AI.",
    images: ["/MyFoto.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
