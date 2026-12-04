import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Arimo, Caveat, Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import { tokens } from "@/design/tokens";
import "./globals.css";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-schibsted",
  display: "swap",
});

const ui = Arimo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arimo",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-caveat",
  display: "swap",
});

const themeBoot = `try{var t=localStorage.getItem(${JSON.stringify(tokens.theme.storageKey)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-mc",t);}catch(e){}`;

export const metadata: Metadata = {
  title: {
    default: "Prototypes",
    template: "%s · Prototypes",
  },
  description: "Feature and UI prototypes for Manny Criado.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-mc="dark"
      suppressHydrationWarning
      className={`${display.variable} ${ui.variable} ${mono.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        {children}
      </body>
    </html>
  );
}
