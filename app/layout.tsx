import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Alif Nurvian — Full Stack Developer",
  description:
    "Portfolio Alif Nurvian, Full Stack Developer yang membangun produk digital cepat, indah, dan bermakna.",
  keywords: ["full stack developer", "next.js", "react", "portfolio", "indonesia"],
  authors: [{ name: "Alif Nurvian" }],
  openGraph: {
    title: "Alif Nurvian — Full Stack Developer",
    description: "Membangun produk digital yang cepat, indah, dan bermakna.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
