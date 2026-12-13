"use client";

import { useActionState, useState } from "react";

import { createListingAction } from "@/app/actions";
import { initialFormState } from "@/lib/form-state";
import {
  DOCUMENT_LABELS,
  DOCUMENT_TYPES,
  LAND_TENURES,
  LAND_TYPES,
  LAND_TYPE_LABELS,
  PLOT_SIZES,
  TENURE_LABELS,
} from "@/lib/types";
import { DISTRICTS, districtForArea } from "@/lib/districts";
import { Spinner } from "@/components/States";

export default function ListingForm() {
  const [state, formAction, pending] = useActionState(
    createListingAction,
    initialFormState,
  );

  // The plot size is typed AND offered as quick-pick buttons, so it needs to
  // be a controlled input — otherwise clicking a button would not change
  // what gets submitted.
  const [plotSize, setPlotSize] = useState("");

  // The area is free text ("Kasagati", "Gayaza Road", "off Jinja Road") and
  // the district is picked from the list. The two are connected: when the
  // area names a place we know, the district is suggested, so a seller never
  // has to remember which district a town council sits in.
  const [area, setArea] = useState("");
  const [district, setDistrict] = useState<string>("Kampala");

  const areaDistrict = (() => {
    const guess = districtForArea(area);
    if (!guess) return null;
    return (DISTRICTS as readonly string[]).includes(guess) ? guess : null;
  })();

  const errors = state.fieldErrors;

  return (
    <form action={formAction} className="card card-pad">
      {state.status === "error" ? (
        <div className="notice notice-error mb-6">
          <span>{state.message}</span>
        </div>
      ) : null}

      <div className="space-y-5">
        <div>
          <label className="field-label" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            name="title"
            className={`field ${errors.title ? "field-error" : ""}`}
            placeholder="2 acres of prime land in Wakiso, title in your name"
            maxLength={120}
            required
          />
          {errors.title ? (
            <p className="field-error-text">{errors.title}</p>
          ) : (
            <p className="field-hint">
              A good title says what, where and how big. Buyers search on it.
            </p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            className={`field min-h-36 resize-y ${errors.description ? "field-error" : ""}`}
            placeholder="Size in acres or hectares, road access, water and power, title documents available, neighbours…"
            maxLength={4000}
            required
          />
          {errors.description ? (
            <p className="field-error-text">{errors.description}</p>
          ) : (
            <p className="field-hint">
              Be honest about what is there. Land sells on trust.
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="price">
              Asking price (UGX)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              className={`field ${errors.price ? "field-error" : ""}`}
              placeholder="45000000"
              required
            />
            {errors.price ? (
              <p className="field-error-text">{errors.price}</p>
            ) : (
              <p className="field-hint">
                Whole shillings. Buyers can filter by price.
              </p>
            )}
          </div>

          <div>
            <label className="field-label" htmlFor="land_type">
              Type of land
            </label>
            <select
              id="land_type"
              name="land_type"
              className={`field ${errors.land_type ? "field-error" : ""}`}
              defaultValue="residential"
              required
            >
              {LAND_TYPES.map((type) => (
                <option key={type} value={type}>
                  {LAND_TYPE_LABELS[type] ?? type}
                </option>
              ))}
            </select>
            {errors.land_type ? (
              <p className="field-error-text">{errors.land_type}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="location">
              Area / town
            </label>
            <input
              id="location"
              name="location"
              className={`field ${errors.location ? "field-error" : ""}`}
              placeholder="Kasagati, Gayaza Road"
              maxLength={120}
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
            {errors.location ? (
              <p className="field-error-text">{errors.location}</p>
            ) : null}
            {areaDistrict ? (
              <p className="mt-2 text-xs leading-relaxed text-ink-500">
                That area is in{" "}
                <button
                  type="button"
                  className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2"
                  onClick={() => setDistrict(areaDistrict)}
                >
                  {areaDistrict} District
                </button>{" "}
                — tap to set it below.
              </p>
            ) : null}
          </div>

          <div>
            <label className="field-label" htmlFor="district">
              District
            </label>
            <select
              id="district"
              name="district"
              className={`field ${errors.district ? "field-error" : ""}`}
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              required
            >
              {DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {errors.district ? (
              <p className="field-error-text">{errors.district}</p>
            ) : null}
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* The title — the part that decides whether this is a safe purchase  */}
      {/* ---------------------------------------------------------------- */}
      <div className="mt-8 border-t border-black/8 pt-8">
        <h3 className="text-sm font-semibold text-ink-900">
          How do you hold this land?
        </h3>
        <p className="mt-1 text-sm text-ink-500">
          Buyers filter on this. Saying it plainly is what stops somebody losing
          their money — and it gets your listing seen.
        </p>

        <div className="mt-5">
          <label className="field-label" htmlFor="land_tenure">
            Land tenure *
          </label>
          <select
            id="land_tenure"
            name="land_tenure"
            className={`field ${errors.land_tenure ? "field-error" : ""}`}
            defaultValue=""
            required
          >
            <option value="" disabled>
              Choose the tenure
            </option>
            {LAND_TENURES.map((tenure) => (
              <option key={tenure} value={tenure}>
                {TENURE_LABELS[tenure] ?? tenure}
              </option>
            ))}
          </select>
          {errors.land_tenure ? (
            <p className="field-error-text">{errors.land_tenure}</p>
          ) : (
            <p className="field-hint">
              Mailo and customary land need the family&apos;s consent to
              transfer. Freehold is full ownership. Leasehold is 49 to 99
              years. Agreement only means there is no registered title.
            </p>
          )}
        </div>

        <div className="mt-6">
          <label className="field-label" htmlFor="plot_size">
            Plot size
          </label>
          <div className="flex flex-wrap gap-2">
            {PLOT_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setPlotSize(size)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  plotSize === size
                    ? "border-brand-600 bg-brand-50 text-brand-800"
                    : "border-black/10 bg-white text-ink-700 hover:border-brand-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <input
            id="plot_size"
            name="plot_size"
            className={`field mt-3 ${errors.plot_size ? "field-error" : ""}`}
            placeholder="e.g. 50 × 100 ft, or 0.05 acres"
            value={plotSize}
            onChange={(e) => setPlotSize(e.target.value)}
            maxLength={60}
          />
          {errors.plot_size ? (
            <p className="field-error-text">{errors.plot_size}</p>
          ) : (
            <p className="field-hint">
              Optional. If you do not know the exact size, leave it blank
              rather than guess — buyers will ask.
            </p>
          )}
        </div>

        <div className="mt-6">
          <span className="field-label">Documents you have</span>
          <p className="mt-1 text-sm text-ink-500">
            Tick everything that is genuinely in your hands. Buyers use this to
            decide whether to call you.
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {DOCUMENT_TYPES.map((doc) => (
              <label
                key={doc}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-black/8 bg-white px-4 py-3 text-sm text-ink-700 transition hover:border-brand-300"
              >
                <input
                  type="checkbox"
                  name="documents"
                  value={doc}
                  className="h-4 w-4 rounded border-black/20 text-brand-600"
                />
                <span>{DOCUMENT_LABELS[doc] ?? doc}</span>
              </label>
            ))}
          </div>
          {errors.documents ? (
            <p className="field-error-text">{errors.documents}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-black/8 pt-6">
        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? (
            <>
              <Spinner className="h-4 w-4" />
              Posting…
            </>
          ) : (
            "Post this land"
          )}
        </button>
        <p className="text-xs text-ink-500">
          Your name and email appear on the listing so buyers can reach you.
        </p>
      </div>
    </form>
  );
}
