import type { Metadata } from "next";
import { Roboto, Inter } from "next/font/google";
import "../globals.css";
import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";

// const inter = Inter({
//   weight: ["400", "700"],
//   subsets: ["latin"],
//   variable: "--font-inter",
//   display: "swap",
//   fallback: ["sans-serif"],
// });
const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
  fallback: ["sans-serif"],
});

const inter = Inter({
  weight: ["700", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["roboto"],
});


export const metadata: Metadata = {
  title: "goPlace",
  description: "Search, explore, and discover the world with goPlace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} ${inter.variable}`}>
        <Header />
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  );
}