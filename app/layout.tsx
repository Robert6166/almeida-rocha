import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Almeida & Rocha Advogados | Advocacia Empresarial, Civil e Trabalhista",
  description:
    "Escritório de advocacia com presença institucional e atendimento personalizado. Atuação em Direito Empresarial, Civil, Trabalhista e Família e Sucessões.",
};

export const viewport: Viewport = {
  themeColor: "#0F1822",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
