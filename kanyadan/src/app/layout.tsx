import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RoyalEntrance3D from "@/components/RoyalEntrance3D";

export const metadata: Metadata = {
  title: "AASHIRWAAD MATRIMONY | India's Trusted Verified Matrimonial Platform",
  description:
    "India's trusted matrimonial platform for verified matches, curated family meetups, community weddings, and end-to-end royal wedding management.",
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
