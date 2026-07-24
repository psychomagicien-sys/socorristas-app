import type { Metadata } from "next";
import { Lora, Raleway } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import EmergencyButton from "@/components/EmergencyButton";

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lora",
});
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: "Socorristas Emocionales",
  description: "Acompañamiento emocional puntual con practicantes certificados O.R.A.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Socorristas",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`h-full antialiased ${lora.variable} ${raleway.variable}`}>
      <body className="min-h-full flex flex-col bg-[#f4faf6] text-stone-700">
        {children}
        <EmergencyButton />
        <CookieBanner />
      </body>
    </html>
  );
}
