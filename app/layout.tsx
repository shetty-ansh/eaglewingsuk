import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

// Inter is the single typeface across the site (variable font, so every weight is available).
// Pages still reference --font-primary (headings) and --font-manrope (body); globals.css points
// both at Inter, so changing the typeface later only needs this file.
const inter = Inter({
  variable: "--font-primary",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eagles Wings UK",
  description: "Eagles Wings UK",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
