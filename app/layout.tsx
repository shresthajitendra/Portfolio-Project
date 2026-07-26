import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import ClientProviders from "@/components/ClientProviders";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Jitendra Shrestha | Portfolio Website",
  description:
    "Explore the luxury, futuristic digital space journey of Jitendra Shrestha - Future AI Engineer, Creative Developer, and Web Enthusiast from Nepal.",
  keywords: ["Jitendra Shrestha", "AI Engineer Nepal", "Creative Developer", "Next.js Portfolio", "WebGL Web Design"],
  authors: [{ name: "Jitendra Shrestha" }],
  openGraph: {
    title: "Jitendra Shrestha | Portfolio Website",
    description: "Futuristic digital space journey of Jitendra Shrestha - Future AI Engineer.",
    url: "https://jitendra.dev",
    siteName: "Jitendra Portfolio",
    locale: "en_US",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jitendra Shrestha | Portfolio Website",
    description: "Future AI Engineer & Creative Developer Portfolio",
    images: ["/logo.png"],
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
      className={`${outfit.variable} dark h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans antialiased overflow-x-hidden overflow-y-auto">
        <ThemeProvider>
          <SmoothScroll>
            <ClientProviders>
              {children}
            </ClientProviders>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
