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
  title: "RioBin Cards",
  description: "Registry and Cardlist for RioBin",
};

// const dmSans({})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.className}>
      <body className="min-h-full flex flex-col">
        <div className="navbar shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl text-base-100" href="/">
              RioBin Cards
            </a>
          </div>
          <div className="flex-none">
            <ul className="menu menu-horizontal px-1">
              <li>
                <a href="/cert">Certification</a>
              </li>
              <li>
                <a href="/card-list">Card List</a>
              </li>
            </ul>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
