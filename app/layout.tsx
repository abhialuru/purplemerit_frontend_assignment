import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import DesktopOnlyNotice from "@/components/DesktopOnlyNotice";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Creator's app",
  description: "Manage your bookings by creating your website",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.className} ${inter.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="hidden lg:contents">{children}</div>
        <DesktopOnlyNotice />
      </body>
    </html>
  );
}
