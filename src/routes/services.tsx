import { createFileRoute } from "@tanstack/react-router";
import { SERVICES } from "@/lib/site";
import { ServiceRow } from "@/components/site/ServiceRow";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Nos services — ComGraphic Dakar" },
      { name: "description", content: "Cartes de visite, bâches, textiles personnalisés, logos, affiches, kakémonos et stands : découvrez toutes les prestations de ComGraphic." },
      { property: "og:title", content: "Nos services — ComGraphic Dakar" },
      { property: "og:description", content: "Impression et création graphique pour les professionnels : six savoir-faire détaillés." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-6 pt-16 lg:px-8 lg:pt-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">Services</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-extrabold leading-[1.05] md:text-7xl">De la création à l’impression, tout sous un même toit.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Chaque prestation est pensée pour vous faire gagner en visibilité, avec des conseils adaptés à votre budget et à vos délais.</p>
      </section>
      <section className="mx-auto max-w-7xl divide-y divide-border px-5 lg:px-8">
        {SERVICES.map((s, i) => <ServiceRow key={s.slug} service={s} index={i} detailed />)}
      </section>
    </>
  );
}
