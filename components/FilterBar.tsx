"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  DOCUMENT_LABELS,
  DOCUMENT_TYPES,
  LAND_TENURES,
  LAND_TYPE_LABELS,
  PLOT_SIZES,
  TENURE_LABELS,
} from "@/lib/types";
import { DISTRICTS } from "@/lib/districts";

export default function FilterBar() {
  const router = useRouter();
  const params = useSearchParams();

  // Local copy of the search text so typing stays smooth, and the URL is
  // only updated once the user pauses. The old version pushed a route change
  // on every single keystroke — one history entry per letter.
  const [query, setQuery] = useState(params.get("q") ?? "");
  const firstRender = useRef(true);

  const update = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(params.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      router.push(`/?${next.toString()}`, { scroll: false });
    },
    [params, router],
  );

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      const current = params.get("q") ?? "";
      if (query === current) return;
      update("q", query);
    }, 350);
    return () => clearTimeout(timer);
  }, [query, params, update]);

  const activeSize = params.get("size") ?? "";

  const hasFilters =
    params.get("q") ||
    params.get("district") ||
    params.get("type") ||
    params.get("tenure") ||
    params.get("size") ||
    params.get("doc") ||
    params.get("max");

  return (
    <div className="card card-pad">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col">
          <span className="field-label">Search</span>
          <input
            type="search"
            className="field"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, description, location…"
          />
        </label>

        <label className="flex flex-col">
          <span className="field-label">District</span>
          <select
            className="field"
            value={params.get("district") ?? ""}
            onChange={(e) => update("district", e.target.value)}
          >
            <option value="">All districts</option>
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col">
          <span className="field-label">Land type</span>
          <select
            className="field"
            value={params.get("type") ?? ""}
            onChange={(e) => update("type", e.target.value)}
          >
            <option value="">All types</option>
            {Object.entries(LAND_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col">
          <span className="field-label">Land tenure</span>
          <select
            className="field"
            value={params.get("tenure") ?? ""}
            onChange={(e) => update("tenure", e.target.value)}
          >
            <option value="">All tenures</option>
            {LAND_TENURES.map((t) => (
              <option key={t} value={t}>
                {TENURE_LABELS[t] ?? t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col">
          <span className="field-label">Max price (UGX)</span>
          <input
            type="number"
            min={0}
            className="field"
            defaultValue={params.get("max") ?? ""}
            placeholder="e.g. 100000000"
            onBlur={(e) => update("max", e.target.value)}
          />
        </label>

        <label className="flex flex-col">
          <span className="field-label">Must have document</span>
          <select
            className="field"
            value={params.get("doc") ?? ""}
            onChange={(e) => update("doc", e.target.value)}
          >
            <option value="">Any documents</option>
            {DOCUMENT_TYPES.map((d) => (
              <option key={d} value={d}>
                {DOCUMENT_LABELS[d] ?? d}
              </option>
            ))}
          </select>
        </label>

        <div className="sm:col-span-2">
          <span className="field-label">Plot size</span>
          <div className="flex flex-wrap gap-2">
            {PLOT_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => update("size", activeSize === size ? "" : size)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  activeSize === size
                    ? "border-brand-600 bg-brand-50 text-brand-800"
                    : "border-black/10 bg-white text-ink-700 hover:border-brand-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {hasFilters ? (
        <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-4">
          <p className="text-xs text-ink-500">Filters are applied as you type.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              router.push("/", { scroll: false });
            }}
            className="btn btn-sm btn-ghost"
          >
            Clear all
          </button>
        </div>
      ) : null}
    </div>
  );
}
