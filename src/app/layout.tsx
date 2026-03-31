import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "quiza — TypeScript Quiz",
  description: "Learn TypeScript through 1000 quiz questions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#09090b] text-white">
        <main className="mx-auto max-w-lg">{children}</main>
      </body>
    </html>
  );
}
