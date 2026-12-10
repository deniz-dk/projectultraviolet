-- Three small fixes from the Dec 10, 2026 site review, applied as migration review_extras_2026_12_10.
-- They run after security_hardening_review_2026_12_10 (the 08 file).

-- Coach photos: only https links (a coach row is shown on the public coaching page).
alter table public.coaches drop constraint if exists coaches_photo_https;
alter table public.coaches add constraint coaches_photo_https
  check (photo_url is null or photo_url ~ '^https://') not valid;

-- The newsletter log is only for the admin dashboard: visitors who aren't signed in get nothing.
revoke all on public.nl_sends from anon;

-- Fixed, empty search path for the admin newsletter function (its body names every schema).
alter function public.admin_newsletter() set search_path = '';
