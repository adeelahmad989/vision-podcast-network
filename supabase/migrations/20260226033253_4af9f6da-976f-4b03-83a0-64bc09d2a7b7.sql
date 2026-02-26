
CREATE TABLE public.division_feed_configs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  rss_url TEXT DEFAULT '',
  spotify_url TEXT DEFAULT '',
  apple_url TEXT DEFAULT '',
  youtube_url TEXT DEFAULT '',
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.division_feed_configs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read feed configs"
  ON public.division_feed_configs FOR SELECT USING (true);

CREATE POLICY "Anyone can insert feed configs"
  ON public.division_feed_configs FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update feed configs"
  ON public.division_feed_configs FOR UPDATE USING (true);

CREATE OR REPLACE FUNCTION public.update_feed_configs_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_division_feed_configs_updated_at
  BEFORE UPDATE ON public.division_feed_configs
  FOR EACH ROW EXECUTE FUNCTION public.update_feed_configs_updated_at();
