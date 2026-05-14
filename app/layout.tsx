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
  title: "My project",
  description: "my project 2",

  openGraph: {
    title: "My project",
    description: "my project 2",

    images: [
      {
        url: "https://www.vectorstock.com/royalty-free-vector/male-person-icon-man-design-graphic-vector-9473285",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <meta  />
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
