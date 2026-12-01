-- ===========================================================================
-- LandFlow — land details: tenure, plot size and documents.
--
-- WHY
--   The original static LandFlow had the layer that actually matters when
--   you buy land in Uganda: the TENURE (mailo, freehold, leasehold, customary
--   or agreement only), the PLOT SIZE, and which DOCUMENTS the seller really
--   has (title deed, sale agreement, survey, consent to transfer…). The
--   Next.js rebuild dropped all of it, so a buyer could not tell a title deed
--   from a verbal agreement. This puts it back.
--
-- HOW TO RUN
--   Supabase Dashboard -> SQL Editor -> paste -> Run. ONCE.
--
-- ORDER MATTERS
--   1. Run THIS file.
--   2. THEN deploy the app that selects the new columns.
--
--   Not the other way round. PostgREST answers "column listings.land_tenure
--   does not exist" for the WHOLE query, so deploying the code first takes
--   the marketplace down — every listing query fails, not just the new one.
--
--   If you DO see that error after running this file, the PostgREST schema
--   cache has not reloaded yet. Wait a minute, or press "Reload schema" in
--   Dashboard -> Settings -> API.
--
-- IDEMPOTENT
--   Running it twice changes nothing. Every statement is `if not exists` or
--   drops the constraint before re-adding it.
-- ===========================================================================

-- ---------------------------------------------------------------------------
-- 1. The new columns.
--
-- `land_tenure` is NULLABLE on purpose. The listings already in the table
-- were posted before this existed, and we are not going to invent a tenure
-- for somebody else's land. New listings must set it — the form requires it.
--
-- `documents` is an ARRAY of document codes, not a set of booleans: a seller
-- may hold a title deed AND a survey AND a consent to transfer. A boolean
-- column per document would need a new migration for every document Uganda
-- ever invents.
--
-- `plot_size` is free text because Ugandan plot sizes are not one unit.
-- "50 x 100 ft" and "0.05 acres" are the same land. A numeric column would
-- force the seller to do arithmetic; the quick-pick buttons in the form cover
-- the common ones and the field accepts anything else.
-- ---------------------------------------------------------------------------
alter table public.listings
  add column if not exists land_tenure text,
  add column if not exists plot_size text,
  add column if not exists documents text[] not null default '{}'::text[];

-- ---------------------------------------------------------------------------
-- 2. The tenure vocabulary.
--
--   mailo      Mailo / customary tenure. Needs the consent of the family and
--              the clan to transfer. You do not "own" it outright.
--   freehold   Freehold. Full ownership, no time limit.
--   leasehold  Leasehold. 49 to 99 years, renewable. You hold a lease, not
--              the land.
--   customary  Family or clan land under customary law.
--   agreement  Sold by agreement only. No registered title. This is the one
--              buyers most often regret, so it gets its own value.
--
-- The constraint is dropped and re-added rather than altered in place,
-- because Postgres cannot widen a CHECK constraint — it can only replace it.
-- `if exists` keeps this safe to re-run.
-- ---------------------------------------------------------------------------
alter table public.listings
  drop constraint if exists listings_land_tenure_check;

alter table public.listings
  add constraint listings_land_tenure_check
  check (
    land_tenure is null
    or land_tenure in ('mailo','freehold','leasehold','customary','agreement')
  );

-- ---------------------------------------------------------------------------
-- 3. The document vocabulary.
--
-- `<@` is Postgres array containment: "every element of `documents` is in
-- the list on the right". An empty array passes it, which is what we want —
-- a seller who has no documents yet can still post.
-- ---------------------------------------------------------------------------
alter table public.listings
  drop constraint if exists listings_documents_check;

alter table public.listings
  add constraint listings_documents_check
  check (
    documents <@ array[
      'title_deed',
      'sale_agreement',
      'survey',
      'zoning',
      'consent_to_transfer',
      'witnessed_agreement'
    ]::text[]
  );

-- ---------------------------------------------------------------------------
-- 4. Widen `land_type`.
--
-- The rebuild shipped four types: residential, commercial, agricultural and
-- industrial. The original static site also had recreational, ranch, wooded,
-- lakefront and other. Nothing is removed — the four existing values stay
-- exactly as they are, and the extra five are added alongside them. A listing
-- posted before this migration keeps its type and stays on the site.
-- ---------------------------------------------------------------------------
alter table public.listings
  drop constraint if exists listings_land_type_check;

alter table public.listings
  add constraint listings_land_type_check
  check (
    land_type in (
      'residential',
      'commercial',
      'agricultural',
      'industrial',
      'recreational',
      'ranch',
      'wooded',
      'lakefront',
      'other'
    )
  );

-- ---------------------------------------------------------------------------
-- 4b. An index on the tenure.
--
-- The marketplace filters by tenure on every browse, so this column is read
-- constantly and filtered on. The index is small (a short text column) and
-- the listing table is small, but it is the one filter that is always on.
-- ---------------------------------------------------------------------------
create index if not exists listings_tenure_idx on public.listings (land_tenure);

-- ---------------------------------------------------------------------------
-- 5. What happens to listings that were posted before this migration.
--
-- Nothing. They keep land_tenure = NULL, and the site shows that as
-- "Not stated by the seller". We do NOT guess somebody else's title status,
-- and we do NOT write to the table just to write NULL over NULL — a no-op
-- UPDATE still rewrites every row and takes a lock on the table while it
-- does it.
--
-- A listing with no stated tenure is a listing that needs a phone call. The
-- operator panel is where that list gets chased.
-- ---------------------------------------------------------------------------
