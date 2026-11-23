import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "@/assets/comgraphic-logo-official.webp";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#a-propos", label: "À propos" },
  { href: "#contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <a href="#" className="shrink-0" aria-label="ComGraphic – retour en haut">
          <img
            src={logo}
            alt="ComGraphic – Communiquez graphiquement bien !"
            className="h-11 w-auto sm:h-14"
            width={170}
            height={63}
          />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="link-underline py-1 text-sm font-semibold text-foreground/80 transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="group hidden items-center gap-2 rounded-full bg-magenta px-5 py-2.5 text-sm font-semibold text-magenta-foreground transition-transform hover:-translate-y-0.5 lg:inline-flex"
        >
          Demander un devis
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
        <button
          className="rounded-md p-2 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <div className="cmyk-bar h-1" />
      {open && (
        <nav
          className="border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden"
          aria-label="Menu mobile"
        >
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-4 font-display text-xl font-semibold"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3 font-semibold text-magenta-foreground"
          >
            Demander un devis <ArrowRight className="h-4 w-4" />
          </a>
        </nav>
      )}
    </header>
  );
}
