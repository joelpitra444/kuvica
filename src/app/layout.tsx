import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kuvica - Marketplace de Serviços",
    template: "%s | Kuvica",
  },
  description: "Encontre e contrate prestadores de serviços qualificados em Angola. A KUVICA conecta você aos melhores profissionais para suas necessidades.",
  keywords: ["marketplace", "serviços", "prestadores de serviço", "Angola", "Kuvica"],
  robots: "index, follow",
  openGraph: {
    title: "Kuvica - Marketplace de Serviços",
    description: "Encontre e contrate prestadores de serviços qualificados em Angola.",
    url: "https://kuvica.vercel.app",
    siteName: "Kuvica",
    images: [
      {
        url: "https://kuvica.vercel.app/images/landing/canalizador.jpg",
        width: 1200,
        height: 630,
        alt: "Kuvica - Encontre Prestadores de Serviços",
      },
    ],
    type: "website",
    locale: "pt_AO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kuvica - Marketplace de Serviços",
    description: "Conectamos você aos melhores prestadores de serviços em Angola.",
    images: ["https://kuvica.vercel.app/images/landing/canalizador.jpg"],
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  alternates: {
    canonical: "https://kuvica.vercel.app",
    languages: {
      "pt-AO": "https://kuvica.vercel.app",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className={`${montserrat.className} antialiased`}>{children}</body>
    </html>
  );
}
