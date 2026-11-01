import type { Metadata } from "next";
import { Poppins, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Héméré Capital | Conseil en Gestion de Patrimoine",
  description: "Créateur de Patrimoine - Accompagnement sur mesure en optimisation fiscale, retraite, immobilier et transmission.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={cn("h-full", poppins.variable, "font-sans", geist.variable)}>
      <body className="min-h-full font-poppins bg-white dark:bg-brand-blue-deep text-brand-blue-deep dark:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
