import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Pre-Exposure Prophylaxis (PrEP) Guide",
  description: "A concise Canadian guide to HIV pre-exposure prophylaxis."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
