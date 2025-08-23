// import type { Metadata } from "next";

import { Tajawal, Roboto } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-tajawal",
  subsets: ["arabic"],
});

const roboto = Roboto({
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-roboto",
  subsets: ["latin"],
});

export default  function LocaleLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  // await fetch("https://jsonplaceholder.typicode.com/todos/1")
  // .then((response) => response.json())
  // .then((json) => console.log(json()))


  return (
    <html lang="ar">
      <body
        className={`${tajawal.variable} ${roboto.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
};