import { Metadata } from "next";
import SearchProviders from "./container/SearchProviders";

export const metadata: Metadata = {
  title: "Encontre Prestadores de Serviços | KUVICA",
  description: "Busque e contrate prestadores de serviços qualificados na KUVICA. Compare avaliações e encontre o profissional ideal para suas necessidades.",
  keywords: "serviços, prestadores, contratação, KUVICA, marketplace",
  robots: "index, follow",
  openGraph: {
    title: "Encontre Prestadores de Serviços | KUVICA",
    description: "Busque e contrate prestadores de serviços qualificados na KUVICA.",
    url: "https://kuvica.vercel.app/providers/search",
    siteName: "KUVICA",
    images: [
      {
        url: "https://kuvica.vercel.app/images/landing/pintor.png",
        width: 1200,
        height: 630,
        alt: "KUVICA - Encontre Prestadores de Serviços",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Encontre Prestadores de Serviços | KUVICA",
    description: "Busque e contrate prestadores de serviços qualificados na KUVICA.",
    images: ["https://kuvica.vercel.app/images/landing/pintor.png"],
  },
};

export default function Page() {
  return <SearchProviders />;
}
