import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Anton, Geist } from "next/font/google";
import "./globals.css";

const fonteGeist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Display: só a palavra gigante, títulos, nomes dos itens e preços
const fonteAnton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brava Burger",
  description: "Hamburgueria artesanal: Angus moído na casa, brioche na manteiga e molhos autorais.",
};

export default function LayoutRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonteGeist.variable} ${fonteAnton.variable} h-full font-sans antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
