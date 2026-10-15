import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import atelier from "@/assets/atelier.jpg";
import { Reveal } from "@/components/site/Reveal";

const VALEURS = [
  { t: "Qualité", d: "Des impressions nettes et des finitions soignées, vérifiées avant chaque livraison." },
  { t: "Écoute", d: "Nous prenons le temps de comprendre votre activité pour vous proposer le bon support." },
  { t: "Délais", d: "Un calendrier clair, défini avec vous dès le départ et respecté." },
  { t: "Conseil", d: "Formats, matériaux, quantités : nous vous orientons vers la solution la plus juste." },
];

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — ComGraphic, communication visuelle à Dakar" },
      { name: "description", content: "ComGraphic accompagne les professionnels de Dakar dans leur communication visuelle, avec exigence de qualité et sens du conseil." },
      { property: "og:title", content: "À propos — ComGraphic" },
      { property: "og:description", content: "Notre vision, notre engagement qualité et notre façon d’accompagner les professionnels." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">À propos</p>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] md:text-6xl">Une équipe au service de votre image.</h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>ComGraphic est un atelier de communication visuelle installé à Camberene, à Dakar. Nous créons et imprimons les supports qui permettent aux entreprises, aux indépendants et aux associations de se faire connaître.</p>
            <p>Notre conviction est simple : une bonne communication doit être claire, cohérente et bien exécutée. C’est pourquoi nous suivons chaque projet de la maquette jusqu’à l’impression.</p>
          </div>
        </div>
        <Reveal className="lg:col-span-6">
          <img src={atelier} alt="Atelier d’impression ComGraphic avec imprimante grand format" width={1200} height={1408} className="aspect-[5/6] w-full rounded-3xl object-cover shadow-soft" />
        </Reveal>
      </section>
      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="text-4xl font-extrabold md:text-5xl">Ce qui nous guide</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {VALEURS.map((v, i) => (
              <Reveal key={v.t} delay={i * 80} className="border-t-2 border-foreground pt-6">
                <span className="font-display text-sm font-bold text-magenta">0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-bold">{v.t}</h3>
                <p className="mt-3 text-muted-foreground">{v.d}</p>
              </Reveal>
            ))}
          </div>
          <Link to="/contact" className="group mt-14 inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-4 font-semibold text-magenta-foreground transition-transform hover:-translate-y-0.5">
            Travaillons ensemble <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
