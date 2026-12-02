import { toDateTimeInput } from "@/lib/datetime";
import type { ListingBanner } from "@/lib/types";

/**
 * The banner form fields, shared by the "add a banner" form and the
 * "edit this banner" form so the two can never drift apart.
 *
 * The photo is the one field that is NOT shared: only the add form needs
 * a file input. The edit form carries the picture it already has in a
 * hidden field and offers a new file alongside it.
 */
export default function BannerFields({
  banner,
  idPrefix,
  showPhoto = false,
}: {
  banner?: ListingBanner | null;
  idPrefix: string;
  showPhoto?: boolean;
}) {
  const id = (name: string) => idPrefix + "-" + name;

  return (
    <>
      {showPhoto ? (
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={id("photo")}>
            Photo
          </label>
          <input
            id={id("photo")}
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            required
            className="field max-w-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-brand-700 hover:file:bg-brand-100"
          />
          <p className="field-hint">
            A wide photo works best — it is cropped to the shape of the
            banner on the phone. JPG, PNG or WebP, up to 5MB.
          </p>
        </div>
      ) : null}

      <div className="sm:col-span-2">
        <label className="field-label" htmlFor={id("title")}>
          Headline
        </label>
        <input
          id={id("title")}
          name="title"
          defaultValue={banner?.title ?? ""}
          className="field"
          maxLength={120}
          required
          placeholder="Land in Kira, ready for building"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="field-label" htmlFor={id("subtitle")}>
          The line under it
        </label>
        <input
          id={id("subtitle")}
          name="subtitle"
          defaultValue={banner?.subtitle ?? ""}
          className="field"
          maxLength={240}
          placeholder="Plots from 1 to 5 acres, title deeds ready."
        />
      </div>

      <div>
        <label className="field-label" htmlFor={id("eyebrow")}>
          Small label (optional)
        </label>
        <input
          id={id("eyebrow")}
          name="eyebrow"
          defaultValue={banner?.eyebrow ?? ""}
          className="field"
          maxLength={60}
          placeholder="New in Mukono"
        />
      </div>

      <div>
        <label className="field-label" htmlFor={id("sortOrder")}>
          Position
        </label>
        <input
          id={id("sortOrder")}
          name="sortOrder"
          type="number"
          defaultValue={banner?.sortOrder ?? 0}
          className="field"
          min={-100}
          max={100}
        />
        <p className="field-hint">Lower numbers show first.</p>
      </div>

      <div>
        <label className="field-label" htmlFor={id("linkHref")}>
          Button goes to (optional)
        </label>
        <input
          id={id("linkHref")}
          name="linkHref"
          defaultValue={banner?.linkHref ?? ""}
          className="field"
          maxLength={300}
          placeholder="/listings?region=Wakiso"
        />
        <p className="field-hint">
          A page on this site, starting with /, or an https:// address.
        </p>
      </div>

      <div>
        <label className="field-label" htmlFor={id("linkLabel")}>
          Button text (optional)
        </label>
        <input
          id={id("linkLabel")}
          name="linkLabel"
          defaultValue={banner?.linkLabel ?? ""}
          className="field"
          maxLength={40}
          placeholder="See the plots"
        />
      </div>

      <div>
        <label className="field-label" htmlFor={id("startsAt")}>
          Show from (optional)
        </label>
        <input
          id={id("startsAt")}
          name="startsAt"
          type="datetime-local"
          defaultValue={toDateTimeInput(banner?.startsAt ?? null)}
          className="field"
        />
      </div>

      <div>
        <label className="field-label" htmlFor={id("endsAt")}>
          Show until (optional)
        </label>
        <input
          id={id("endsAt")}
          name="endsAt"
          type="datetime-local"
          defaultValue={toDateTimeInput(banner?.endsAt ?? null)}
          className="field"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-center gap-2.5 text-sm font-medium text-ink-700">
          <input
            type="checkbox"
            name="isActive"
            value="true"
            defaultChecked={banner?.isActive ?? true}
            className="h-4 w-4 rounded border-black/20 text-brand-700 focus:ring-brand-500/30"
          />
          Show this banner on the homepage
        </label>
      </div>
    </>
  );
}
