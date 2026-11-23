import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import hero from "@/assets/realisation-kakemonos.webp";
import aboutImage from "@/assets/realisation-brochure-hazar.webp";
import { SERVICES, CONTACT } from "@/lib/site";
import { ServiceRow } from "@/components/site/ServiceRow";
import { Reveal } from "@/components/site/Reveal";
import { PortfolioGrid } from "@/components/site/PortfolioGrid";
import { DevisForm } from "@/components/site/DevisForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ComGraphic — Impression & communication visuelle à Dakar" },
      {
        name: "description",
        content:
          "Cartes de visite, bâches, textiles, logos, affiches et kakémonos : ComGraphic imprime et crée vos supports de communication à Dakar.",
      },
      { property: "og:title", content: "ComGraphic — Impression & communication visuelle à Dakar" },
      {
        property: "og:description",
        content:
          "Création graphique et impression publicitaire pour les professionnels au Sénégal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-[#102c57] text-white lg:min-h-[calc(100svh-8rem)]">
        <img
          src={hero}
          alt=""
          aria-hidden="true"
          width={1536}
          height={1024}
          fetchPriority="high"
          className="hero-photo-blend absolute inset-y-0 right-[-9%] hidden h-full w-[72%] object-cover object-center lg:block"
        />
        <div
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#102c57] via-[#102c57]/75 via-[42%] to-transparent to-[68%] lg:block"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto flex max-w-7xl items-center px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[calc(100svh-8rem)] lg:px-8">
          <div className="max-w-xl lg:max-w-[32rem]">
            <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-sun sm:text-sm">
              <span className="cmyk-bar h-1 w-12 rounded-full" aria-hidden="true" />
              Création graphique & impression à Dakar
            </div>
            <h1 className="max-w-[14ch] text-[clamp(2.8rem,6vw,5.5rem)] font-black leading-[0.98] tracking-[-0.045em] text-white">
              Votre communication,
              <span className="mt-2 block text-sun">notre passion !</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              De vos idées à l’impression, nous donnons forme à vos supports avec créativité,
              qualité et soin.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#services"
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-sun px-7 py-4 font-semibold text-ink shadow-soft transition-transform hover:-translate-y-0.5"
              >
                Découvrir nos services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-primary"
              >
                <Phone className="h-4 w-4" /> Nous contacter
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/25 pt-3">
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl font-bold text-sun">15+</span>
                <span className="max-w-[9rem] text-sm font-semibold leading-tight text-white/85">
                  ans d’expérience à vos côtés
                </span>
              </div>
              <span className="hidden h-9 w-px bg-white/30 sm:block" aria-hidden="true" />
              <span className="text-sm font-semibold text-white/85">Du papier au grand format</span>
            </div>
          </div>
        </div>
        <div className="relative mx-auto h-[220px] max-w-7xl px-5 sm:h-[300px] lg:hidden">
          <img
            src={hero}
            alt="Kakémonos publicitaires ComGraphic présentés sur leurs supports"
            width={1536}
            height={1024}
            className="h-full w-full object-contain object-bottom"
          />
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-16 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">Nos services</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
            Onze savoir-faire pour une image qui marque.
          </h2>
        </Reveal>
        <div className="divide-y divide-border">
          {SERVICES.map((s, i) => (
            <ServiceRow key={s.slug} service={s} index={i} detailed />
          ))}
        </div>
      </section>

      <section id="realisations" className="scroll-mt-24 bg-muted py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Réalisations
            </p>
            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Quelques réalisations en images
            </h2>
          </Reveal>
          <div className="mt-12">
            <PortfolioGrid />
          </div>
        </div>
      </section>

      <section id="a-propos" className="scroll-mt-24 bg-muted/40 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-[32rem]">
              <div
                className="absolute -bottom-3 -left-3 h-2/3 w-2/3 rounded-2xl bg-sun/60"
                aria-hidden="true"
              />
              <img
                src={aboutImage}
                alt="Brochure de présentation réalisée pour HAZAR Bâtiment et Travaux Publics"
                loading="lazy"
                width={1536}
                height={1024}
                className="relative aspect-[3/2] w-full rounded-3xl object-contain shadow-soft"
              />
              <div className="absolute bottom-4 left-4 rounded-full bg-background/95 px-4 py-2 text-sm font-bold text-primary shadow-md backdrop-blur">
                Création & impression à Dakar
              </div>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={100}>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">
              À propos de ComGraphic
            </p>
            <h2 className="mt-4 max-w-[20ch] text-3xl font-extrabold leading-tight sm:text-4xl">
              Donnez vie à vos idées, valorisez votre image !
            </h2>
            <p className="mt-4 text-base font-bold text-primary">
              Plus de 15 ans d’expérience au service de votre communication.
            </p>
            <div className="mt-6 space-y-4 text-base leading-7 text-muted-foreground">
              <p>
                Chez COMGRAPHIC, nous transformons vos idées en supports de communication percutants
                ! Spécialistes de l’impression numérique et du grand format, nous mettons notre
                expertise, notre créativité et nos équipements performants à votre service pour vous
                offrir des impressions de haute qualité, aux couleurs éclatantes et aux finitions
                impeccables.
              </p>
              <p>
                Du papier au textile, nous imprimons sur tous types de supports ! Cartes de visite,
                flyers, affiches, brochures, banderoles, bâches publicitaires, enseignes, stickers,
                impressions DTF sur textile et bien plus encore : nous avons la solution adaptée à
                vos besoins.
              </p>
              <p>
                Que vous soyez une entreprise, un commerce, une association ou un particulier, nous
                vous accompagnons de la conception à la réalisation pour faire de chaque projet une
                réussite. Qualité, rapidité, créativité et prix compétitifs sont au cœur de nos
                engagements.
              </p>
              <p>
                Avec plus de 15 ans de savoir-faire, faites le choix d’un partenaire qui comprend
                vos exigences et donne à votre image toute la visibilité qu’elle mérite.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sun">Contact</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Un projet en tête ? Parlons-en.
            </h2>
            <p className="mt-5 text-primary-foreground/85">
              Quelques lignes suffisent : le support, les quantités, vos délais. Nous revenons vers
              vous avec une proposition adaptée.
            </p>
            <ul className="mt-8 space-y-3 text-primary-foreground/85">
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-sun" />
                {CONTACT.address}
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-sun" />
                <a className="link-underline" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-sun" />
                <a className="link-underline" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-primary-foreground/70 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground hover:text-primary"
            >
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
