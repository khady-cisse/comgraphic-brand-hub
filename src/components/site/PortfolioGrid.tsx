import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/site";
import hero from "@/assets/hero.jpg";
import atelier from "@/assets/atelier.jpg";

// Exemples visuels — à remplacer par les vraies réalisations de l’entreprise.
export const PORTFOLIO = [
  { image: SERVICES[1]!.image, title: "Bâche de façade grand format", category: "Signalétique", span: "md:col-span-2 md:row-span-2" },
  { image: SERVICES[3]!.image, title: "Papeterie de marque", category: "Identité visuelle", span: "" },
  { image: SERVICES[4]!.image, title: "Série d’affiches événementielles", category: "Affiches", span: "" },
  { image: SERVICES[2]!.image, title: "Collection textile personnalisée", category: "Textile", span: "md:col-span-2" },
  { image: SERVICES[5]!.image, title: "Stand salon et kakémonos", category: "Salon", span: "" },
  { image: SERVICES[0]!.image, title: "Cartes et brochures", category: "Supports imprimés", span: "" },
  { image: hero, title: "Kit de communication complet", category: "Supports imprimés", span: "md:col-span-2" },
  { image: atelier, title: "Impression grand format en atelier", category: "Production", span: "" },
];

export function PortfolioGrid({ limit }: { limit?: number }) {
  const items = limit ? PORTFOLIO.slice(0, limit) : PORTFOLIO;
  return (
    <div className="grid auto-rows-[240px] gap-5 md:grid-cols-4">
      {items.map((p, i) => (
        <Reveal key={p.title} delay={(i % 4) * 80} className={cn("group relative overflow-hidden rounded-2xl", p.span)}>
          <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-5 pt-16">
            <p className="text-xs font-bold uppercase tracking-widest text-sun">{p.category}</p>
            <p className="mt-1 font-display text-lg font-semibold text-ink-foreground">{p.title}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
