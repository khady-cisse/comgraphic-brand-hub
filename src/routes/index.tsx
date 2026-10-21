import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import hero from "@/assets/hero.jpg";
import atelier from "@/assets/atelier.jpg";
import { SERVICES, CONTACT } from "@/lib/site";
import { ServiceRow } from "@/components/site/ServiceRow";
import { Reveal } from "@/components/site/Reveal";
import { PortfolioGrid } from "@/components/site/PortfolioGrid";
import { DevisForm } from "@/components/site/DevisForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ComGraphic — Impression & communication visuelle à Dakar" },
      { name: "description", content: "Cartes de visite, bâches, textiles, logos, affiches et kakémonos : ComGraphic imprime et crée vos supports de communication à Dakar." },
      { property: "og:title", content: "ComGraphic — Impression & communication visuelle à Dakar" },
      { property: "og:description", content: "Création graphique et impression publicitaire pour les professionnels au Sénégal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="hero-shell relative overflow-hidden bg-background lg:min-h-[500px]">
        <div className="cmyk-bar absolute inset-x-0 top-0 h-1.5" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pt-12 lg:min-h-[500px] lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-12">
          <div className="lg:col-span-6">
            <h1 className="max-w-[560px] text-5xl font-extrabold leading-[0.92] tracking-[-0.06em] text-ink md:text-6xl xl:text-[5.4rem]">
              Votre communication,{" "}
              <span className="block text-magenta">notre passion&nbsp;!</span>
            </h1>
            <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-muted-foreground md:text-[1.15rem]">
              ComGraphic vous accompagne dans tous vos projets d’impression et de communication visuelle au Sénégal. Qualité, créativité et respect des délais garantis.
            </p>
          </div>

          <div className="pointer-events-none lg:col-span-6">
            <div className="hero-artwork ml-auto aspect-square w-full max-w-[620px] lg:aspect-auto lg:h-[500px]">
              <div className="hero-artwork__panel" />
              <img src={hero} alt="Kakémono, brochure, casquette, mug et cartes de visite imprimés aux couleurs ComGraphic" width={1024} height={1024} className="h-full w-full object-contain object-right" />
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Actions principales" className="relative z-20 -mt-16 bg-transparent px-5 py-8">
        <div className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft">
          <a href="#services" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">
            Découvrir nos services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-background px-7 py-4 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            <Phone className="h-4 w-4" /> Nous contacter
          </a>
        </div>
      </nav>

      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-16 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">Nos services</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Six savoir-faire pour une image qui marque.</h2>
        </Reveal>
        <div className="divide-y divide-border">
          {SERVICES.map((s, i) => <ServiceRow key={s.slug} service={s} index={i} detailed />)}
        </div>
      </section>

      <section id="realisations" className="scroll-mt-24 bg-muted py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Réalisations</p>
            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">Un aperçu de notre atelier</h2>
          </Reveal>
          <div className="mt-12"><PortfolioGrid /></div>
        </div>
      </section>

      <section id="a-propos" className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <Reveal><img src={atelier} alt="Graphiste vérifiant des épreuves couleur devant une imprimante grand format" loading="lazy" width={1200} height={1408} className="aspect-[5/6] w-full rounded-3xl object-cover shadow-soft" /></Reveal>
        <Reveal delay={100}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">À propos</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Communiquer graphiquement bien.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Basés à Camberene, à Dakar, nous réunissons création graphique et impression sous un même toit. Cela nous permet de suivre chaque projet de près, de conseiller nos clients et de veiller à la qualité du rendu final.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Entreprises, commerces, associations ou particuliers : nous mettons la même exigence dans une carte de visite que dans une bâche grand format.
          </p>
        </Reveal>
      </section>

      <section id="contact" className="scroll-mt-24 bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sun">Contact</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Un projet en tête ? Parlons-en.</h2>
            <p className="mt-5 text-primary-foreground/85">Quelques lignes suffisent : le support, les quantités, vos délais. Nous revenons vers vous avec une proposition adaptée.</p>
            <ul className="mt-8 space-y-3 text-primary-foreground/85">
              <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-sun" />{CONTACT.address}</li>
              <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-sun" /><a className="link-underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li className="flex items-center gap-3"><Phone className="h-5 w-5 text-sun" /><a className="link-underline" href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
            </ul>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-primary-foreground/70 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground hover:text-primary">
              <MessageCircle className="h-5 w-5" /> Écrire sur WhatsApp
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-background p-6 text-foreground shadow-soft md:p-10">
              <DevisForm defaultService="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
