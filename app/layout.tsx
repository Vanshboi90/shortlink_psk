import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Link Shortener",
  description: "A fast and efficient link shortener built with Next.js edge redirects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
