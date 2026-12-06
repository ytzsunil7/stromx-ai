import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "stromx.ai — AI App Builder",
  description: "Build apps from ideas with AI-powered project tools."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
