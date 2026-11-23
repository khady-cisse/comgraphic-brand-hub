import { ArrowRight, Check } from "lucide-react";
import type { Service } from "@/lib/site";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function ServiceRow({
  service,
  index,
  detailed = false,
}: {
  service: Service;
  index: number;
  detailed?: boolean;
}) {
  const imageLeft = index % 2 === 0;
  const num = String(index + 1).padStart(2, "0");
  return (
    <article
      id={service.slug}
      className={cn("scroll-mt-28 pb-14 md:pb-24", index === 0 ? "pt-8 md:pt-6" : "pt-14 md:pt-24")}
    >
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <Reveal className={cn("md:col-span-7", !imageLeft && "md:order-2")}>
          <div className="relative mx-auto max-w-[36rem]">
            <div
              className={cn(
                "absolute -bottom-4 h-2/3 w-2/3 rounded-2xl",
                imageLeft ? "-left-4 bg-sun/40" : "-right-4 bg-magenta/20",
              )}
              aria-hidden
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-soft">
              <img
                src={service.image}
                alt={service.alt}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </Reveal>
        <Reveal className={cn("md:col-span-5", !imageLeft && "md:order-1")} delay={120}>
          <span className="font-display text-6xl font-bold text-primary/15 md:text-7xl">{num}</span>
          <h3 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">{service.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {detailed ? service.long : service.short}
          </p>
          {detailed && (
            <>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {service.usages.map((u) => (
                  <li key={u} className="flex items-center gap-2 text-sm font-medium">
                    <Check className="h-4 w-4 shrink-0 text-magenta" /> {u}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Pour qui ? </span>
                {service.publics}
              </p>
            </>
          )}
          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary"
          >
            <span className="link-underline">Demander un devis</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </article>
  );
}
