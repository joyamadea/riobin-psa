import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DM_Sans } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "RioBin PSA",
  description: "Registry and Cardlist for Riobin",
};

// const dmSans({})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.className}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
