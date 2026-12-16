create table if not exists public.ic38_test_passes (
  payment_id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null
);
alter table public.ic38_test_passes enable row level security;
revoke all on public.ic38_test_passes from anon, authenticated;
grant select, insert on public.ic38_test_passes to service_role;
insert into storage.buckets(id,name,public) values ('ic38-test-papers','ic38-test-papers',false) on conflict do nothing;
