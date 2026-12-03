import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ethan Secret Santa",
  description: "50 hours of work",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className=" min-h-screen flex flex-col">
        <header className="flex items-center justify-center gap-2 md:gap-6 pt-2">
          <Image
            src="/sickflames.gif"
            alt="Flames"
            width={500}
            height={100}
            className="w-34 md:w-64 lg:w-96 xl:w-[500px] h-auto"
            unoptimized
          />

          <h1 className="bg-green-700 px-2 py-2 md:px-6 rounded-2xl text-center text-xs md:text-xl lg:text-2xl font-bold tracking-widest">
            ETHANS AWESOME CHRISTMAS SITE
          </h1>

          <Image
            src="/sickflames.gif"
            alt="Flames"
            width={500}
            height={100}
            className="w-34 md:w-64 lg:w-96 xl:w-[500px] h-auto"
            unoptimized
          />
        </header>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
