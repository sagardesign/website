import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScroll";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sagar.design — Premium Studio & Creative Engineering",
  description: "Award-winning digital experience studio designing and engineering premium digital products. Specializing in Next.js, Three.js, WebGL, and Framer Motion.",
  keywords: ["Design Studio", "Creative Developer", "Next.js 15", "Three.js", "React Three Fiber", "Framer Motion", "Stripe design", "Linear design", "WebGL Portfolio"],
  authors: [{ name: "Sagar" }],
  openGraph: {
    title: "Sagar.design — Premium Studio & Creative Engineering",
    description: "Award-winning digital experience studio designing and engineering premium digital products.",
    type: "website",
    locale: "en_US",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <body className="bg-background text-foreground font-sans min-h-screen">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}


