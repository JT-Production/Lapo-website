import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import localFont from "next/font/local";

export const myFont = localFont({
  src: [
    {
      path: "../assets/fonts/AeonikTRIAL-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/AeonikTRIAL-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-myFont", // optional: for CSS variable
});

export const metadata = {
  title: "LAPO MFB",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`font-aeonik ${myFont.className} overflow-x-hidden `}
        suppressHydrationWarning={true}
      >
        {/* <SmoothScroll/> */}
        {children}
      </body>
    </html>
  );
}
