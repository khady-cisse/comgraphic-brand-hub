CREATE TABLE public.devis_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL,
  contact text NOT NULL,
  service text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.devis_requests TO service_role;
ALTER TABLE public.devis_requests ENABLE ROW LEVEL SECURITY;