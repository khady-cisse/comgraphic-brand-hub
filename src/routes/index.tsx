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
              <a href="#services" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">
                Découvrir nos services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-background px-7 py-4 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                <Phone className="h-4 w-4" /> Nous contacter
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div
              aria-hidden
              className="absolute -right-24 -top-10 bottom-0 left-4 bg-primary lg:-right-32"
              style={{ borderRadius: "62% 38% 55% 45% / 48% 60% 40% 52%", transform: "rotate(-6deg)" }}
            />
            <div className="absolute -left-8 -bottom-4 h-24 w-44 rounded-full bg-sun" aria-hidden />
            <div className="absolute -left-6 -top-6 h-16 w-16 rounded-full bg-magenta" aria-hidden />
            <img src={hero} alt="Kakémono, brochure, casquette, mug et cartes de visite imprimés aux couleurs ComGraphic" width={1024} height={768} className="relative aspect-[4/3] w-full object-cover shadow-soft" style={{ borderRadius: "46% 54% 52% 48% / 50% 46% 54% 50%" }} />
            <div className="absolute -bottom-6 right-0 hidden w-64 rounded-2xl bg-card p-5 shadow-soft sm:block lg:-right-6">
              <ul className="space-y-3 text-sm font-semibold text-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-magenta" />
                  <span>Basé à Camberene<br />Dakar – Sénégal</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-magenta" />
                  <a className="link-underline break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-magenta" />
                  <a className="link-underline" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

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
