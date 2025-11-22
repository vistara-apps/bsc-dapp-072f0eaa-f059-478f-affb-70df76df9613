import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AffinityChain - Verifiable Recommendations & On-Chain Affinity",
  description: "Build transparent, auditable recommendations and user-owned reputation on BSC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-bg text-text-light antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
