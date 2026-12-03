import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RoyalEntrance3D from "@/components/RoyalEntrance3D";

export const metadata: Metadata = {
  title: "AASHIRWAAD WEDDINGS | India's First Matrimonial Platform with a Dowry-Free Zone",
  description:
    "India's first matrimonial platform featuring a dedicated Dowry-Free Zone. Find your verified life partner, plan your wedding, and manage everything at one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#1A0202] text-white flex flex-col min-h-screen selection:bg-[#FF8917] selection:text-[#1A0202]">
        <RoyalEntrance3D />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
