
-- Drop the overly permissive write policies
DROP POLICY IF EXISTS "Anyone can insert feed configs" ON public.division_feed_configs;
DROP POLICY IF EXISTS "Anyone can update feed configs" ON public.division_feed_configs;

-- Only authenticated users can insert/update
CREATE POLICY "Authenticated users can insert feed configs"
  ON public.division_feed_configs FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update feed configs"
  ON public.division_feed_configs FOR UPDATE
  TO authenticated
  USING (true);
