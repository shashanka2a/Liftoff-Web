import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../src/index.css";
import "../src/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Liftoff - Design That Launches Startups",
  description: "Transform your startup with world-class design. We create beautiful, functional interfaces that help your business take off.",
  keywords: ["design", "startup", "UI/UX", "web design", "branding"],
  authors: [{ name: "Liftoff" }],
  openGraph: {
    title: "Liftoff - Design That Launches Startups",
    description: "Transform your startup with world-class design.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liftoff - Design That Launches Startups",
    description: "Transform your startup with world-class design.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

