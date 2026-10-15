import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import { DevisForm } from "@/components/site/DevisForm";
import { CONTACT } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { service?: string } =>
    typeof s["service"] === "string" ? { service: s["service"] } : {},
  head: () => ({
    meta: [
      { title: "Contact & devis — ComGraphic Dakar" },
      { name: "description", content: "Décrivez votre projet d’impression ou de communication visuelle et recevez un devis de ComGraphic à Dakar." },
      { property: "og:title", content: "Contact & devis — ComGraphic" },
      { property: "og:description", content: "Demandez un devis pour vos supports imprimés, textiles, logos ou kakémonos." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();
  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
      <div className="lg:col-span-5">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-magenta">Contact</p>
        <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] md:text-6xl">Parlez-nous de votre projet.</h1>
        <p className="mt-6 text-lg text-muted-foreground">Quelques lignes suffisent : le support, les quantités, vos délais. Nous revenons vers vous avec une proposition adaptée.</p>
        <ul className="mt-10 space-y-5">
          <li className="flex items-center gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-magenta"><MapPin className="h-5 w-5" /></span>{CONTACT.address}</li>
          <li className="flex items-center gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-magenta"><Mail className="h-5 w-5" /></span><a className="link-underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li className="flex items-center gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-magenta"><Phone className="h-5 w-5" /></span><a className="link-underline" href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
        </ul>
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
          <MessageCircle className="h-5 w-5" /> Écrire sur WhatsApp
        </a>
      </div>
      <div className="lg:col-span-7"><DevisForm defaultService={service ?? ""} /></div>
    </section>
  );
}
