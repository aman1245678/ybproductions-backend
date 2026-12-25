import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RoyalEntrance3D from "@/components/RoyalEntrance3D";

export const metadata: Metadata = {
  title: "AASHIRWAAD MATRIMONY | Trusted Matchmaking & Wedding Platform",
  description:
    "Trusted matrimonial platform for genuine matches, curated family meetups, community weddings, and end-to-end royal wedding management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FFFDF9] text-[#2B1B17] flex flex-col min-h-screen selection:bg-[#8B1E3F] selection:text-white overflow-x-hidden">
        <RoyalEntrance3D />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
