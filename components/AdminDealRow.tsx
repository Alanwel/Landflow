"use client";

import Image from "next/image";
import { useActionState } from "react";

import { adminSetDealAction } from "@/app/actions";
import { Spinner } from "@/components/States";
import { toDateInput } from "@/lib/datetime";
import { initialFormState } from "@/lib/form-state";
import { formatUgx } from "@/lib/format";
import type { AdminDealListing } from "@/lib/admin";

/**
 * One listing in the hot-deals editor.
 *
 * The checkbox, the label and the expiry all go out in ONE form, so the
 * admin never has to wonder whether the label they typed was saved.
 */
export default function AdminDealRow({ listing }: { listing: AdminDealListing }) {
  const [state, action, saving] = useActionState(
    adminSetDealAction,
    initialFormState,
  );

  return (
    <li className="card card-pad">
      <div className="flex flex-wrap items-start gap-4">
        {listing.coverUrl ? (
          <Image
            src={listing.coverUrl}
            alt=""
            width={96}
            height={64}
            sizes="96px"
            className="h-16 w-24 shrink-0 rounded-lg object-cover"
          />
        ) : (
          <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-sand-100 text-2xl">
            🏞️
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-ink-900">{listing.title}</span>
            {listing.isDeal ? (
              <span className="badge badge-brand">hot deal</span>
            ) : null}
          </div>
          <p className="mt-1 text-sm text-ink-500">
            {listing.location}, {listing.district} ·{" "}
            <span className="font-semibold text-brand-700">
              {formatUgx(listing.price)}
            </span>
          </p>
        </div>
      </div>

      {state.status === "error" ? (
        <div className="notice notice-error mt-4">
          <span>{state.message}</span>
        </div>
      ) : null}
      {state.status === "success" ? (
        <div className="notice notice-success mt-4">
          <span>{state.message}</span>
        </div>
      ) : null}

      <form
        action={action}
        className="mt-4 grid gap-4 rounded-xl border border-black/10 bg-sand-50 p-4 sm:grid-cols-3"
      >
        <input type="hidden" name="listingId" value={listing.id} />

        <div className="sm:col-span-3">
          <label className="flex items-center gap-2.5 text-sm font-medium text-ink-700">
            <input
              type="checkbox"
              name="isDeal"
              value="true"
              defaultChecked={listing.isDeal}
              className="h-4 w-4 rounded border-black/20 text-brand-700 focus:ring-brand-500/30"
            />
            Show this listing in the hot deals
          </label>
        </div>

        <div>
          <label className="field-label" htmlFor={"deal-label-" + listing.id}>
            Label
          </label>
          <input
            id={"deal-label-" + listing.id}
            name="dealLabel"
            defaultValue={listing.dealLabel ?? ""}
            className="field"
            maxLength={80}
            placeholder="Price reduced"
          />
        </div>

        <div>
          <label className="field-label" htmlFor={"deal-until-" + listing.id}>
            Until
          </label>
          <input
            id={"deal-until-" + listing.id}
            name="dealExpiresAt"
            type="date"
            defaultValue={toDateInput(listing.dealExpiresAt)}
            className="field"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary btn-sm"
          >
            {saving ? (
              <>
                <Spinner className="h-3.5 w-3.5" />
                Saving…
              </>
            ) : (
              "Save"
            )}
          </button>
        </div>
      </form>
    </li>
  );
}
