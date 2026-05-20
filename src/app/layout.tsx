import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SR Joy | Full-Stack Developer & ML Engineer",
  description:
    "Portfolio of SR Joy — Full-Stack Developer, ML Engineer, and Builder of things.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full overflow-x-hidden antialiased`}
    >
      <body className="min-h-full overflow-x-hidden flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
