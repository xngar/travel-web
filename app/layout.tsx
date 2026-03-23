import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vacation PROPERTY — Discover Your Perfect Holiday Home",
  description:
    "Browse stunning vacation properties worldwide. From beachfront villas to mountain retreats, find the perfect holiday home with Vacation PROPERTY.",
  openGraph: {
    title: "Vacation PROPERTY — Discover Your Perfect Holiday Home",
    description:
      "Browse stunning vacation properties worldwide. From beachfront villas to mountain retreats, find your perfect holiday home.",
    type: "website",
    locale: "en_US",
    siteName: "Vacation PROPERTY",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vacation PROPERTY — Discover Your Perfect Holiday Home",
    description:
      "Browse stunning vacation properties worldwide. Find your perfect holiday home.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans antialiased bg-background text-foreground flex flex-col min-h-screen overflow-x-hidden">
        {/* Accessibility: Skip to Content */}
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>

        <Navbar />

        <div id="main-content" className="flex-1" role="main">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}
