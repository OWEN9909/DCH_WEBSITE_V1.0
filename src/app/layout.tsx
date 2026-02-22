import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Care Home - AI-Powered Care Management",
  description: "AI-Powered SaaS Platform for Residential Care Facilities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
