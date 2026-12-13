-- ---------------------------------------------------------------------------
-- sponsors — the paying advertisers
--
-- A sponsor is NOT a listing. It is a business paying for a placement: a
-- land practice, a surveyor, a bank, a builder's supplier.
--
-- The rule that matters: a sponsor must never be mistakable for a listing.
-- LandFlow sells the trust that a listing is real, so a sponsor has no
-- price, no photograph of land and no listing wording, and it always
-- carries a visible SPONSORED label in the app.
--
-- There is no 'is_admin' check anywhere in the app. Writes go through
-- SECURITY DEFINER functions that check it themselves, exactly like the
-- homepage banner does.
-- ---------------------------------------------------------------------------

create table if not exists public.sponsors (
  id            uuid primary key default gen_random_uuid(),
  name          text not null check (length(name) between 1 and 120),
  service       text not null check (length(service) between 1 and 120),
  blurb         text not null default '' check (length(blurb) <= 240),
  href          text not null check (length(href) between 1 and 300),
  contact_label text not null default 'Visit their site'
                  check (length(contact_label) between 1 and 40),
  logo_url      text check (logo_url is null or length(logo_url) <= 400),
  -- Where the placement appears:
  --   home     the slim strip under the hero on the homepage
  --   listing  the card at the bottom of a listing's sidebar
  --   guide    the card inside a guide page, where the reader needs help
  placement     text not null check (placement in ('home','listing','guide')),
  sort_order    int not null default 0,
  is_active     boolean not null default false,
  starts_at     timestamptz,
  ends_at       timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists sponsors_placement_idx
  on public.sponsors (placement, is_active, sort_order);

alter table public.sponsors enable row level security;

-- The public may read the sponsors that are switched on and inside their
-- date window. Nothing else is readable.
drop policy if exists "sponsors_public_read" on public.sponsors;
create policy "sponsors_public_read"
  on public.sponsors for select
  to anon, authenticated
  using (
    is_active
    and (starts_at is null or starts_at <= now())
    and (ends_at is null or ends_at > now())
  );

-- No writes from the browser. The functions below are the only door.
revoke insert, update, delete on public.sponsors from anon, authenticated;
grant select on public.sponsors to anon, authenticated;

-- ---------------------------------------------------------------------------
-- The admin door.
-- ---------------------------------------------------------------------------

create or replace function public.admin_upsert_sponsor(
  p_id            uuid,
  p_name          text,
  p_service       text,
  p_blurb         text,
  p_href          text,
  p_contact_label text,
  p_logo_url      text,
  p_placement     text,
  p_sort_order    int,
  p_is_active     boolean,
  p_starts_at     timestamptz,
  p_ends_at       timestamptz
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Only an admin can change the sponsors.'
      using errcode = '42501';
  end if;

  if p_placement is null or p_placement not in ('home','listing','guide') then
    raise exception 'Unknown placement.'
      using errcode = '22023';
  end if;

  if p_id is null then
    insert into public.sponsors (
      name, service, blurb, href, contact_label, logo_url,
      placement, sort_order, is_active, starts_at, ends_at
    )
    values (
      p_name, p_service, coalesce(p_blurb, ''), p_href,
      coalesce(p_contact_label, 'Visit their site'), p_logo_url,
      p_placement, coalesce(p_sort_order, 0), coalesce(p_is_active, false),
      p_starts_at, p_ends_at
    )
    returning id into v_id;
  else
    update public.sponsors
    set name          = p_name,
        service       = p_service,
        blurb         = coalesce(p_blurb, ''),
        href          = p_href,
        contact_label = coalesce(p_contact_label, 'Visit their site'),
        logo_url      = p_logo_url,
        placement     = p_placement,
        sort_order    = coalesce(p_sort_order, 0),
        is_active     = coalesce(p_is_active, false),
        starts_at     = p_starts_at,
        ends_at       = p_ends_at,
        updated_at    = now()
    where id = p_id
    returning id into v_id;
  end if;

  return v_id;
end;
$$;

create or replace function public.admin_delete_sponsor(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Only an admin can change the sponsors.'
      using errcode = '42501';
  end if;

  delete from public.sponsors where id = p_id;
end;
$$;

revoke all on function public.admin_upsert_sponsor(uuid, text, text, text, text, text, text, text, int, boolean, timestamptz, timestamptz) from public;
revoke all on function public.admin_delete_sponsor(uuid) from public;
grant execute on function public.admin_upsert_sponsor(uuid, text, text, text, text, text, text, text, int, boolean, timestamptz, timestamptz) to authenticated;
grant execute on function public.admin_delete_sponsor(uuid) to authenticated;
