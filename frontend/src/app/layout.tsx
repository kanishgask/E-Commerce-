import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "ShopSphere Cloud - The Future of Cloud Native Shopping",
  description: "Experience premium, lightning-fast serverless shopping powered by AWS and Next.js. Shop now for state-of-the-art tech and accessories.",
  keywords: ["serverless", "ecommerce", "aws", "next.js", "cloud native", "shopsphere"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
