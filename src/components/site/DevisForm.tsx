import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitDevis, devisSchema } from "@/lib/devis.functions";
import { SERVICES } from "@/lib/site";

type Errors = Partial<Record<"nom" | "contact" | "service" | "message", string>>;

const field =
  "mt-2 w-full rounded-xl border border-input bg-card px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export function DevisForm({ defaultService = "" }: { defaultService?: string }) {
  const send = useServerFn(submitDevis);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = devisSchema.safeParse(fd);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      await send({ data: parsed.data });
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-soft" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
        <h3 className="mt-4 text-2xl font-bold">Demande bien reçue</h3>
        <p className="mt-2 text-muted-foreground">Merci ! Notre équipe a bien reçu votre demande et reviendra vers vous.</p>
        <button onClick={() => setStatus("idle")} className="link-underline mt-6 font-semibold text-primary">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-10">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-semibold">
          Nom complet
          <input name="nom" className={field} autoComplete="name" aria-invalid={!!errors.nom} />
          {errors.nom && <span className="mt-1 block text-xs text-destructive">{errors.nom}</span>}
        </label>
        <label className="block text-sm font-semibold">
          Téléphone ou e-mail
          <input name="contact" className={field} aria-invalid={!!errors.contact} />
          {errors.contact && <span className="mt-1 block text-xs text-destructive">{errors.contact}</span>}
        </label>
      </div>
      <label className="mt-5 block text-sm font-semibold">
        Service souhaité
        <select name="service" defaultValue={defaultService} className={field} aria-invalid={!!errors.service}>
          <option value="">Choisir un service…</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
          <option value="Autre">Autre besoin</option>
        </select>
        {errors.service && <span className="mt-1 block text-xs text-destructive">{errors.service}</span>}
      </label>
      <label className="mt-5 block text-sm font-semibold">
        Votre projet
        <textarea name="message" rows={5} className={field} placeholder="Quantités, formats, délais, idées…" aria-invalid={!!errors.message} />
        {errors.message && <span className="mt-1 block text-xs text-destructive">{errors.message}</span>}
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {status === "error" && (
        <p className="mt-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
          L’envoi a échoué. Merci de réessayer ou de nous contacter par téléphone.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-magenta px-7 py-4 font-semibold text-magenta-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60 md:w-auto"
      >
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Envoyer ma demande
      </button>
    </form>
  );
}
