import type { Metadata } from "next";
import { Caveat, Lora, Plus_Jakarta_Sans } from "next/font/google";
import { NieveFondo } from "@/components/NieveFondo";
import "./globals.css";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Buzón Navideño del Polo Norte",
  description:
    "Escribe tu carta para Santa Claus, envíala al Polo Norte con ayuda de los elfos y recibe tu postal navideña personalizada.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${lora.variable} ${plusJakarta.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#FDF8F0] text-[#231917] selection:bg-[#9B1B30]/15 selection:text-[#9B1B30]">
        <NieveFondo />
        {children}
      </body>
    </html>
  );
}
