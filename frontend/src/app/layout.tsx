import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Helping Heart Central Hub",
  description: "Centralized chapter management and reporting",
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