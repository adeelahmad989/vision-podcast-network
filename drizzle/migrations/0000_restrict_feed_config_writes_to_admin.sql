CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role); $$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
-- Backfill only the verified existing invited administrator, not arbitrary signups.
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::public.app_role FROM auth.users
WHERE id = '59713f11-4ade-43d9-bb49-0fb4d78ccc6d'::uuid AND invited_at IS NOT NULL;
ALTER POLICY "Authenticated users can update feed configs" ON public.division_feed_configs TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
ALTER POLICY "Authenticated users can insert feed configs" ON public.division_feed_configs TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
-- Public SELECT is intentional: these are public podcast feeds and platform links.
GRANT SELECT ON public.division_feed_configs TO anon, authenticated;
GRANT INSERT, UPDATE ON public.division_feed_configs TO authenticated;
GRANT ALL ON public.division_feed_configs TO service_role;