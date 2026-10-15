import { Link } from "@tanstack/react-router";
import { MapPin, Mail, Phone } from "lucide-react";
import logo from "@/assets/comgraphic-logo.png.asset.json";
import { CONTACT, SERVICES } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="cmyk-bar h-1.5" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-block rounded-lg bg-background p-3">
            <img src={logo.url} alt="ComGraphic" className="h-10 w-auto" loading="lazy" width={150} height={50} />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-foreground/70">
            Impression, création graphique et communication visuelle à Dakar. Nous donnons forme à vos idées, du logo à la bâche grand format.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-sun">Navigation</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {([
              ["/", "Accueil"],
              ["/services", "Services"],
              ["/realisations", "Réalisations"],
              ["/a-propos", "À propos"],
              ["/contact", "Contact"],
            ] as const).map(([to, l]) => (
              <li key={to}>
                <Link to={to} className="link-underline text-ink-foreground/80 hover:text-ink-foreground">{l}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-sun">Services</h3>
          <ul className="mt-5 space-y-3 text-sm text-ink-foreground/80">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to="/services" hash={s.slug} className="link-underline hover:text-ink-foreground">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-sun">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-ink-foreground/80">
            <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-magenta" />{CONTACT.address}</li>
            <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-magenta" /><a href={`mailto:${CONTACT.email}`} className="link-underline">{CONTACT.email}</a></li>
            <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-magenta" /><a href={CONTACT.phoneHref} className="link-underline">{CONTACT.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-ink-foreground/60 lg:px-8">
          © {new Date().getFullYear()} ComGraphic — Communiquer graphiquement bien !
        </p>
      </div>
    </footer>
  );
}
