import { Roboto } from "next/font/google";
import localFont from "next/font/local";

export const myFont = localFont({
  src: "../public/THICCCBOI-Regular.ttf",
  variable: "--font-my-font",
});

export const roboto = Roboto({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ['latin'],
  style: ['normal', 'italic'],
})
