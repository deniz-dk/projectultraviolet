-- REQUIRE TWO-STEP SIGN-IN FOR ADMIN WORK. APPLIED DEC 11, 2026 (after the admin enrolled).
-- Run this only after the admin account has set up an authenticator app on
-- #account/settings and has logged in with a code at least once. Run before that,
-- it locks the admin panel (and every admin-only read) until it is reverted.
--
-- How it works: Supabase puts the session's assurance level in the JWT claim "aal".
-- A password-only session is aal1; after the authenticator code it is aal2.
-- is_admin() is used by every admin function and admin policy, so changing it here
-- covers admin_stats, admin_traffic, admin_users, admin_coaching, admin_newsletter,
-- admin_update_feedback, review_coach_application, set_coach_visible, the news
-- policies, coach-docs and the admin reads on profiles, feedback and applications.
-- Members' own reads ("own row OR is_admin()") keep working at aal1.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin')
     and coalesce((select auth.jwt()) ->> 'aal', 'aal1') = 'aal2';
$$;

-- To undo (if the authenticator app is lost), run the old definition:
-- create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = ''
-- as $$ select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'); $$;
-- An admin's lost app can also be removed in the Supabase dashboard: Authentication, Users, the user, then delete the MFA factor.
