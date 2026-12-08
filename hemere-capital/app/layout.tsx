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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://hemere-capital.fr"),
  title: "HEMERE CAPITAL | Conseil en gestion de patrimoine",
  description:
    "Notre expertise patrimoniale au service de vos ambitions : structurer, optimiser et transmettre votre patrimoine avec un interlocuteur dédié et une stratégie construite pour vous.",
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
