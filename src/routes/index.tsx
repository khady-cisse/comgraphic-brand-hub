import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";
import hero from "@/assets/hero.jpg";
import atelier from "@/assets/atelier.jpg";
import { SERVICES, CONTACT } from "@/lib/site";
import { ServiceRow } from "@/components/site/ServiceRow";
import { Reveal } from "@/components/site/Reveal";
import { PortfolioGrid } from "@/components/site/PortfolioGrid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ComGraphic — Impression & communication visuelle à Dakar" },
      { name: "description", content: "Cartes de visite, bâches, textiles, logos, affiches et kakémonos : ComGraphic imprime et crée vos supports de communication à Dakar." },
      { property: "og:title", content: "ComGraphic — Impression & communication visuelle à Dakar" },
      { property: "og:description", content: "Création graphique et impression publicitaire pour les professionnels au Sénégal." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-12 lg:px-8 lg:pt-20">
          <div className="lg:col-span-6">
            <h1 className="text-5xl font-extrabold leading-[1.05] text-ink md:text-6xl lg:text-7xl">
              Votre communication,{" "}
              <span className="text-magenta">notre passion&nbsp;!</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              ComGraphic vous accompagne dans tous vos projets d’impression et de communication visuelle au Sénégal. Qualité, créativité et respect des délais garantis.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/services" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">
                Découvrir nos services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-background px-7 py-4 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                <Phone className="h-4 w-4" /> Nous contacter
              </Link>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="absolute -right-16 -top-12 h-[125%] w-[115%] bg-primary lg:-right-24 lg:rounded-l-[10rem]" style={{ borderRadius: "58% 42% 45% 55% / 55% 48% 52% 45%" }} aria-hidden />
            <div className="absolute -left-8 bottom-2 h-20 w-36 rounded-full bg-sun" aria-hidden />
            <div className="absolute -left-4 top-6 h-16 w-16 rounded-full bg-magenta/80" aria-hidden />
            <img src={hero} alt="Cartes de visite, brochures, casquette et mug imprimés aux couleurs ComGraphic" width={1600} height={1200} className="relative aspect-[4/3] w-full object-contain drop-shadow-soft" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">Nos services</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Six savoir-faire pour une image qui marque.</h2>
        </Reveal>
        <div className="divide-y divide-border">
          {SERVICES.map((s, i) => <ServiceRow key={s.slug} service={s} index={i} />)}
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Réalisations</p>
              <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">Un aperçu de notre atelier</h2>
            </div>
            <Link to="/realisations" className="group inline-flex items-center gap-2 font-semibold text-primary">
              <span className="link-underline">Voir le portfolio</span> <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <div className="mt-12"><PortfolioGrid limit={5} /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <Reveal><img src={atelier} alt="Graphiste vérifiant des épreuves couleur devant une imprimante grand format" loading="lazy" width={1200} height={1408} className="aspect-[5/6] w-full rounded-3xl object-cover shadow-soft" /></Reveal>
        <Reveal delay={100}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">À propos</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Communiquer graphiquement bien.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Basés à Camberene, à Dakar, nous réunissons création graphique et impression sous un même toit. Cela nous permet de suivre chaque projet de près, de conseiller nos clients et de veiller à la qualité du rendu final.
          </p>
          <Link to="/a-propos" className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary">
            <span className="link-underline">En savoir plus</span> <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-20 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Un projet en tête ? Parlons-en.</h2>
            <ul className="mt-6 space-y-2 text-primary-foreground/85">
              <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-sun" />{CONTACT.address}</li>
              <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-sun" /><a className="link-underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li className="flex items-center gap-3"><Phone className="h-5 w-5 text-sun" /><a className="link-underline" href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
            </ul>
          </div>
          <Link to="/contact" className="group inline-flex items-center gap-2 self-start rounded-full bg-sun px-8 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5 lg:self-center">
            Demander un devis <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
