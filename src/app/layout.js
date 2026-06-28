import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/Components/Shared/Header";
import Footer from "@/Components/Shared/Footer";
import EnrollModal from "@/Components/Shared/EnrollModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dhurandhar Academy & Classes",
  description: "Dhurandhar Defence & Fitness Academy - Discipline se Direction, Direction se Selection",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white overflow-x-hidden">
        <Header />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <EnrollModal />
      </body>
    </html>
  );
}
