import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Justice Inequality Advocacy | Fighting for Fairness in the Legal System",
  description: "An advocacy project addressing discrimination and inequality against poor people in the justice system. Promoting alternatives to incarceration and support-based approaches.",
  keywords: ["justice reform", "poverty", "legal system", "advocacy", "equality"],
  openGraph: {
    title: "Justice Shouldn't Depend on Income",
    description: "Advocacy for a fairer justice system that addresses poverty-driven crime through support, not punishment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
