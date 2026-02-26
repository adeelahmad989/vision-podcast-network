
CREATE TABLE IF NOT EXISTS public.episodes (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  division_slug text NOT NULL,
  guid text NOT NULL,
  title text NOT NULL,
  excerpt text,
  publish_date timestamptz,
  duration text,
  audio_url text,
  link_url text,
  thumbnail text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (division_slug, guid)
);

ALTER TABLE public.episodes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read episodes"
  ON public.episodes FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert episodes"
  ON public.episodes FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update episodes"
  ON public.episodes FOR UPDATE
  USING (true);

CREATE POLICY "Authenticated users can delete episodes"
  ON public.episodes FOR DELETE
  USING (true);

CREATE INDEX IF NOT EXISTS episodes_division_slug_idx ON public.episodes (division_slug);
CREATE INDEX IF NOT EXISTS episodes_publish_date_idx ON public.episodes (publish_date DESC);
