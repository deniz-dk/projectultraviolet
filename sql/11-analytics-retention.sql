-- ANALYTICS RETENTION: delete events older than 12 months, every day at 07:15 UTC.
-- Matches the privacy page ("We delete analytics records after 12 months.").
-- Applied Dec 11, 2026. Undo: select cron.unschedule('uv-events-retention');
select cron.schedule(
  'uv-events-retention',
  '15 7 * * *',
  $$ delete from public.events where created_at < now() - interval '12 months' $$
);
