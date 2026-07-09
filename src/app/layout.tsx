import "./globals.css";
import type { Metadata } from "next";

import Navbar from "../components/public/Navbar";
import Footer from "../components/public/Footer";

export const metadata: Metadata = {
  title: "ServiceHub",
  description: "Service marketplace platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}