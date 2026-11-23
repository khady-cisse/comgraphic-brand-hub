import { Reveal } from "./Reveal";
import brochure from "@/assets/realisation-brochure-hazar.webp";
import sac from "@/assets/realisation-sac-bapteme.webp";
import sachet from "@/assets/realisation-sachet-kalom.webp";
import cartes from "@/assets/realisation-cartes.webp";
import etiquette from "@/assets/realisation-etiquettes.webp";
import kakemonos from "@/assets/realisation-kakemonos.webp";
import polo from "@/assets/realisation-polo.webp";
import pulls from "@/assets/realisation-pulls.webp";
import grandFormat from "@/assets/realisation-flyer-grand-format.webp";

export const PORTFOLIO = [
  { image: cartes, title: "Cartes de visite ComGraphic", category: "Petit format" },
  { image: grandFormat, title: "Communication grand format", category: "Publicité" },
  { image: polo, title: "Polo personnalisé Wagnou", category: "Textile" },
  { image: etiquette, title: "Étiquettes ComGraphic", category: "Adhésifs" },
  { image: pulls, title: "Impression de pulls", category: "Textile" },
  { image: kakemonos, title: "Kakémonos publicitaires", category: "Grand format" },
  { image: sac, title: "Sac cadeau personnalisé", category: "Packaging" },
  { image: sachet, title: "Sachet Kalom Shoes", category: "Packaging" },
  { image: brochure, title: "Brochure HAZAR BTP", category: "Brochure" },
];

export function PortfolioGrid({ limit }: { limit?: number }) {
  const items = limit ? PORTFOLIO.slice(0, limit) : PORTFOLIO;
  return (
    <div className="grid auto-rows-[240px] gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {items.map((p, i) => (
        <Reveal
          key={p.title}
          delay={(i % 4) * 80}
          className="group overflow-hidden rounded-2xl bg-background shadow-soft"
        >
          <div className="flex h-full flex-col">
            <div className="min-h-0 flex-1 p-3">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="bg-ink px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-widest text-sun">{p.category}</p>
              <p className="mt-1 font-display text-base font-semibold text-ink-foreground">
                {p.title}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
