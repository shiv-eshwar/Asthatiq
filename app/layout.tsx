import type { Metadata } from "next";
import { Toaster } from "@/src/lib/toaster";
import "./globals.css";

export const metadata: Metadata = {
  title: "AesthatiQ",
  description: "Aesthetic healthcare marketplace Clinicea integration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
