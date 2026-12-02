"use client";

import { useActionState } from "react";

import { adminSaveBannerAction } from "@/app/actions";
import BannerFields from "@/components/BannerFields";
import { Spinner } from "@/components/States";
import { initialFormState } from "@/lib/form-state";

/**
 * The "add a banner" form.
 *
 * The file input needs encType on the FORM, not just on the button --
 * that is the bit people forget, and without it the photo never arrives.
 */
export default function AdminBannerForm() {
  const [state, action, saving] = useActionState(
    adminSaveBannerAction,
    initialFormState,
  );

  return (
    <form
      action={action}
      encType="multipart/form-data"
      className="card card-pad"
    >
      <h3 className="text-base font-bold tracking-tight text-ink-900">
        Add a banner
      </h3>
      <p className="mt-1 text-sm text-ink-500">
        The photo banner at the top of the homepage. You can have more than
        one -- they then take turns, and the one with the lowest position
        shows first.
      </p>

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

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <BannerFields idPrefix="new-banner" showPhoto />
      </div>

      <div className="mt-5">
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? (
            <>
              <Spinner className="h-4 w-4" />
              Saving…
            </>
          ) : (
            "Add the banner"
          )}
        </button>
      </div>
    </form>
  );
}
