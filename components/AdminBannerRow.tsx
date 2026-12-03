"use client";

import Image from "next/image";
import { useActionState } from "react";

import {
  adminDeleteBannerAction,
  adminSaveBannerAction,
} from "@/app/actions";
import BannerFields from "@/components/BannerFields";
import { Spinner } from "@/components/States";
import { initialFormState } from "@/lib/form-state";
import type { ListingBanner } from "@/lib/types";

/**
 * One banner in the admin panel.
 *
 * Two forms: one to save it, one to remove it. Each has its own action
 * state, so saving one banner does not reset the others.
 */
export default function AdminBannerRow({ banner }: { banner: ListingBanner }) {
  const [saveState, saveAction, saving] = useActionState(
    adminSaveBannerAction,
    initialFormState,
  );
  const [deleteState, deleteAction, deleting] = useActionState(
    adminDeleteBannerAction,
    initialFormState,
  );

  return (
    <li className="card card-pad">
      <div className="flex flex-wrap items-start gap-4">
        <Image
          src={banner.imageUrl}
          alt=""
          width={128}
          height={80}
          sizes="128px"
          className="h-20 w-32 shrink-0 rounded-lg object-cover"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-ink-900">{banner.title}</span>
            <span
              className={
                "badge " + (banner.isActive ? "badge-brand" : "badge-neutral")
              }
            >
              {banner.isActive ? "showing" : "hidden"}
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-500">
            Position {banner.sortOrder}
            {banner.eyebrow ? " · " + banner.eyebrow : ""}
            {banner.endsAt ? " · until " + banner.endsAt.slice(0, 10) : ""}
          </p>
        </div>
      </div>

      {deleteState.status === "error" ? (
        <div className="notice notice-error mt-4">
          <span>{deleteState.message}</span>
        </div>
      ) : null}
      {deleteState.status === "success" ? (
        <div className="notice notice-success mt-4">
          <span>{deleteState.message}</span>
        </div>
      ) : null}

      <details className="mt-4">
        <summary className="btn btn-sm btn-secondary cursor-pointer">Edit</summary>

        <form
          action={saveAction}
          encType="multipart/form-data"
          className="mt-4 grid gap-4 rounded-xl border border-black/10 bg-sand-50 p-4 sm:grid-cols-2"
        >
          <input type="hidden" name="bannerId" value={banner.id} />
          <input type="hidden" name="existingImageUrl" value={banner.imageUrl} />
          <input type="hidden" name="existingImagePath" value={banner.imagePath} />

          {saveState.status === "error" ? (
            <div className="notice notice-error sm:col-span-2">
              <span>{saveState.message}</span>
            </div>
          ) : null}
          {saveState.status === "success" ? (
            <div className="notice notice-success sm:col-span-2">
              <span>{saveState.message}</span>
            </div>
          ) : null}

          <BannerFields banner={banner} idPrefix={"banner-" + banner.id} />

          <div className="sm:col-span-2">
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
                "Save changes"
              )}
            </button>
          </div>
        </form>
      </details>

      <form action={deleteAction} className="mt-3">
        <input type="hidden" name="bannerId" value={banner.id} />
        <input type="hidden" name="imagePath" value={banner.imagePath} />
        <button
          type="submit"
          disabled={deleting}
          className="btn btn-sm btn-danger"
          onClick={(event) => {
            if (!confirm("Remove this banner from the homepage?")) {
              event.preventDefault();
            }
          }}
        >
          {deleting ? "Removing…" : "Remove banner"}
        </button>
      </form>
    </li>
  );
}
