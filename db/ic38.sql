create table if not exists public.ic38_google_passes (
 payment_id text primary key,
 user_id text not null,
 mode text not null check(mode in ('test','live')),
 expires_at timestamptz not null
);
alter table public.ic38_google_passes enable row level security;
revoke all on public.ic38_google_passes from anon, authenticated;
grant select, insert on public.ic38_google_passes to service_role;
insert into storage.buckets(id,name,public) values ('ic38-test-papers','ic38-test-papers',false) on conflict do nothing;
