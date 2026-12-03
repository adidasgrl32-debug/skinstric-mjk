import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Skinstric",
  description: "Your AI Skin Analysis",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-[#1A1B1C]">
        <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-6 text-xs uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <a href="/" className="font-bold">SKINSTRIC</a>
            <span className="text-[#1a1b1c83]">[ INTRO ]</span>
          </div>
          <button className="bg-[#1A1B1C] text-white px-4 py-2 text-[10px] font-semibold">
            ENTER CODE
          </button>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
