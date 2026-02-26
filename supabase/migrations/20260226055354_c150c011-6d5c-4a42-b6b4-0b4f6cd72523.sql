
CREATE POLICY "Authenticated users can read subscribers" ON public.newsletter_subscribers
  FOR SELECT USING (auth.role() = 'authenticated');
