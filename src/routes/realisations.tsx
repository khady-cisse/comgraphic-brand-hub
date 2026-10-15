import { createFileRoute } from "@tanstack/react-router";
import { PortfolioGrid } from "@/components/site/PortfolioGrid";

export const Route = createFileRoute("/realisations")({
  head: () => ({
    meta: [
      { title: "Réalisations — ComGraphic" },
      { name: "description", content: "Portfolio de ComGraphic : supports imprimés, identités visuelles, affiches, textiles personnalisés et signalétique." },
      { property: "og:title", content: "Réalisations — ComGraphic" },
      { property: "og:description", content: "Un aperçu visuel des supports créés et imprimés par ComGraphic à Dakar." },
    ],
  }),
  component: () => (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Réalisations</p>
      <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.05] md:text-7xl">Nos supports en images.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Imprimés, identités, affiches, textiles et signalétique : une sélection de types de projets que nous réalisons.</p>
      <div className="mt-14"><PortfolioGrid /></div>
    </section>
  ),
});
