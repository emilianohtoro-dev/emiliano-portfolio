import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://emiliano-portfolio.vercel.app"
  ),
  title: "Emiliano Hernán Toro | Ciencia de Datos, IA & Full Stack",
  description:
    "Portafolio de Emiliano Hernán Toro. Estudiante de Ciencia de Datos e Inteligencia Artificial (UNM), Desarrollador Full Stack, Pipelines de Datos y Automatización con IA.",
  keywords: [
    "Emiliano Hernán Toro",
    "Ciencia de Datos",
    "Inteligencia Artificial",
    "Full Stack",
    "Python",
    "PostgreSQL",
    "JavaScript",
    "Automatización",
    "Portafolio",
  ],
  openGraph: {
    title: "Emiliano Hernán Toro | Ciencia de Datos, IA & Full Stack",
    description:
      "Aplicaciones web de punta a punta, pipelines de datos y flujos de automatización asistidos por IA.",
    type: "website",
    locale: "es_AR",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground selection:bg-primary/25 selection:text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
