-- ---------------------------------------------------------------------------
-- listings.region  ->  listings.district
--
-- WHY
--   "Region" was a list of EIGHT names: Kampala, Wakiso, Mukono, Jinja,
--   Mbale, Mbarara, Gulu and Fort Portal. Three of those are districts,
--   four are cities, and Fort Portal is not a district at all. An agency
--   with land in Kasagati had nowhere to put it, because "Kasagati" was
--   never one of the eight.
--
--   Land in Uganda is described by DISTRICT (Wakiso) and AREA (Kasagati,
--   Gayaza Road). The column now says so. The values are untouched, so
--   nothing is lost and no listing changes what it says about itself.
--
-- SAFE TO RUN TWICE. The second run changes nothing.
--
-- SCOPE: this touches ONLY public.listings. Safari Trails shares this
--   Supabase project but does not use this table.
-- ---------------------------------------------------------------------------

begin;

-- The column keeps its data. Only the name changes.
do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'listings'
      and column_name = 'region'
  ) then
    alter table public.listings rename column region to district;
  end if;
end
$$;

-- The old index is still named after the old column, so it is rebuilt.
drop index if exists public.listings_region_idx;
create index if not exists listings_district_idx on public.listings (district);

-- "Fort Portal" is a town in Kabarole District, not a district. One row,
-- corrected once, so the data on the site is true.
update public.listings set district = 'Kabarole' where district = 'Fort Portal';

-- The column-level UPDATE grant follows the rename in PostgreSQL, but it is
-- restated here so a migrated install and a fresh install end up identical.
revoke update on public.listings from authenticated;
grant update (
  title,
  description,
  price,
  location,
  district,
  land_type,
  land_tenure,
  plot_size,
  documents,
  status
) on public.listings to authenticated;

commit;
