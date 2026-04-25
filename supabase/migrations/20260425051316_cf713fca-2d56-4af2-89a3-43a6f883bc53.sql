-- Defense-in-depth: explicit RESTRICTIVE policy that denies any write to
-- user_roles unless the caller is already an admin. RESTRICTIVE policies are
-- AND-combined with permissive policies, so this acts as a hard floor and
-- prevents accidental privilege escalation if another permissive policy is
-- added in the future.

DROP POLICY IF EXISTS "block non-admin role writes" ON public.user_roles;

CREATE POLICY "block non-admin role writes"
ON public.user_roles
AS RESTRICTIVE
FOR ALL
TO anon, authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

-- Make absolutely sure no broad table-level grants exist outside of RLS for
-- anon/authenticated. RLS is the only gate that should matter here.
REVOKE INSERT, UPDATE, DELETE ON public.user_roles FROM anon, authenticated;