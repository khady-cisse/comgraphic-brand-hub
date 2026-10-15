import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const devisSchema = z.object({
  nom: z.string().trim().min(2, "Indiquez votre nom").max(100),
  contact: z.string().trim().min(6, "Indiquez un téléphone ou un e-mail").max(150),
  service: z.string().trim().min(1, "Choisissez un service").max(100),
  message: z.string().trim().min(10, "Décrivez votre besoin (10 caractères min.)").max(2000),
  website: z.string().max(0).optional(),
});

export const submitDevis = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => devisSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("devis_requests").insert({
      nom: data.nom,
      contact: data.contact,
      service: data.service,
      message: data.message,
    });
    if (error) {
      console.error(error);
      throw new Error("L’envoi a échoué. Merci de réessayer.");
    }
    return { ok: true };
  });
