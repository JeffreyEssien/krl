import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from '../components/Navbar';
import { ThemeProvider } from 'next-themes';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kilogbederecords.com"),
  title: {
    default: "Kilogbede Records Ltd. - Urban Afrobeat Powerhouse",
    template: "%s | Kilogbede Records Ltd."
  },
  description: "Discover the latest in urban Afrobeat. Join the movement with KRL - home to rising stars and global hits.",
  keywords: "Afrobeat, music label, Kilogbede Records, urban music, new releases",
  authors: [{ name: "Kilogbede Records Ltd." }],
  creator: "Kilogbede Records Ltd.",
  publisher: "Kilogbede Records Ltd.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kilogbederecords.com",
    siteName: "Kilogbede Records Ltd.",
    title: "Kilogbede Records Ltd. - Urban Afrobeat Powerhouse",
    description: "Join the urban Afrobeat movement. Latest music, artists, store, and community.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kilogbede Records - Bee Theme OG"
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kilogbede Records Ltd.",
    description: "Urban Afrobeat Powerhouse | Join the Movement",
    images: ["/twitter-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "your-google-site-verification-token",
  },
};

import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#FFD700",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main className="pt-16"> {/* Offset for fixed navbar */}
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
