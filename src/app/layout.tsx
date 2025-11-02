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
  title: "NeuroSync AI",
  description: "Modern Web Experience with Liquify",
  icons: {
    icon: "/Images/download-removebg-preview.png", // 👈 Logo ka path (place logo file in /public/logo.png)
  },
  openGraph: {
    title: "NeuroSync AI",
    description: "Modern Web Experience with Liquify",
    images: [
      {
        url: "/Images/download-removebg-preview.png", // 👈 Ye Google aur social media share ke liye
        alt: "Liquify Logo",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
