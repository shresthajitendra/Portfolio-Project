import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Script from "next/script";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jitendra Shrestha | Immersive AI & Creative Portfolio",
  description:
    "Explore the luxury, futuristic digital space journey of Jitendra Shrestha - Future AI Engineer, Creative Developer, and Web Enthusiast from Nepal.",
  keywords: ["Jitendra Shrestha", "AI Engineer Nepal", "Creative Developer", "Next.js Portfolio", "Three.js", "WebGL Web Design"],
  authors: [{ name: "Jitendra Shrestha" }],
  openGraph: {
    title: "Jitendra Shrestha | Immersive AI & Creative Portfolio",
    description: "Futuristic digital space journey of Jitendra Shrestha - Future AI Engineer.",
    url: "https://jitendra.dev",
    siteName: "Jitendra Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jitendra Shrestha | Immersive Portfolio",
    description: "Future AI Engineer & Creative Developer Portfolio",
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
      className={`${outfit.variable} ${spaceGrotesk.variable} dark h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans antialiased text-[#f5f5f7] bg-[#030303] overflow-x-hidden overflow-y-auto">
        <ThemeProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
        <Script
          src="https://jiten332893.pythonanywhere.com/static/widget.js"
          data-api-url="https://jiten332893.pythonanywhere.com/api/chat"
          data-name="Site Assistant"
          data-accent="#39ffe0"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
