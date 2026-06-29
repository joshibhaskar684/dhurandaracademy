// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import LayoutWrapper from "@/Components/Shared/LayoutWrapper";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title: "Dhurandhar Academy & Classes",
//   description: "Dhurandhar Defence & Fitness Academy - Discipline se Direction, Direction se Selection",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <head>
//   <link rel="preconnect" href="https://fonts.googleapis.com"/>
// <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true"/>
// <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Jost:ital,wght@0,100..900;1,100..900&family=ZCOOL+QingKe+HuangYou&display=swap" rel="stylesheet"/>
//   </head>
//       <body className="min-h-full flex flex-col bg-white overflow-x-hidden">
//         <LayoutWrapper>
//           {children}
//         </LayoutWrapper>
//       </body>
//     </html>
//   );
// }
export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        </head>
      <body>
    {children}
    </body>

    </html>
  )}