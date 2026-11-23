import { MapPin, Mail, Phone } from "lucide-react";
import logo from "@/assets/comgraphic-logo-official.webp";
import { CONTACT, SERVICES } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="cmyk-bar h-1.5" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-block rounded-lg bg-background p-3">
            <img
              src={logo}
              alt="ComGraphic"
              className="h-10 w-auto"
              loading="lazy"
              width={170}
              height={63}
            />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-foreground/70">
            Impression, création graphique et communication visuelle à Dakar. Nous donnons forme à
            vos idées, du logo à la bâche grand format.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-sun">Navigation</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {(
              [
                ["#", "Accueil"],
                ["#services", "Services"],
                ["#realisations", "Réalisations"],
                ["#a-propos", "À propos"],
                ["#contact", "Contact"],
              ] as const
            ).map(([href, l]) => (
              <li key={href}>
                <a
                  href={href}
                  className="link-underline text-ink-foreground/80 hover:text-ink-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-sun">Services</h3>
          <ul className="mt-5 space-y-3 text-sm text-ink-foreground/80">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="link-underline hover:text-ink-foreground">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-sun">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-ink-foreground/80">
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-magenta" />
              {CONTACT.address}
            </li>
            <li className="flex gap-3">
              <Mail className="h-5 w-5 shrink-0 text-magenta" />
              <a href={`mailto:${CONTACT.email}`} className="link-underline">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-magenta" />
              <a href={CONTACT.phoneHref} className="link-underline">
                {CONTACT.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-ink-foreground/60 lg:px-8">
          © {new Date().getFullYear()} ComGraphic - Communiquez graphiquement bien !
        </p>
      </div>
      <a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Discuter sur WhatsApp au ${CONTACT.whatsappPhone}`}
        className="fixed bottom-5 right-5 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.654-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.002-5.45 4.439-9.886 9.893-9.886 2.64.001 5.12 1.03 6.99 2.903a9.865 9.865 0 0 1 2.9 6.99c-.002 5.448-4.439 9.884-9.889 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c-.001 2.096.547 4.142 1.588 5.946L0 24l6.335-1.662a11.882 11.882 0 0 0 5.708 1.454h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.477-8.411z" />
        </svg>
      </a>
    </footer>
  );
}
