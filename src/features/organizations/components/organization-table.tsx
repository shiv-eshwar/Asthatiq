"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { ORGANIZATION_PAGE_SIZE_OPTIONS } from "../constants/organization-fields";
import type { DTOOrganizationBase } from "../dto/organization.dto";
import { useOrganizationTable } from "../hooks/use-organization-table";
import { DeleteOrganizationButton } from "./delete-organization-button";
import {
  getOrganizationId,
  getOrganizationName,
  type OrganizationSortKey,
} from "./organization-table.utils";

const columns: Array<{ key: OrganizationSortKey; label: string }> = [
  { key: "Name", label: "Name" },
  { key: "Code", label: "Code" },
  { key: "Email", label: "Email" },
  { key: "Mobile", label: "Phone" },
  { key: "City", label: "City" },
  { key: "ModifiedDatetime", label: "Modified" },
];

export function OrganizationTable({
  organizations,
}: {
  organizations: DTOOrganizationBase[];
}) {
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();
  const table = useOrganizationTable(organizations);

  function refresh() {
    startRefresh(() => router.refresh());
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">
            Organization List
          </h2>
          <p className="text-sm text-slate-500">
            {table.totalResults} organization{table.totalResults === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={table.query}
            onChange={(event) => table.setQuery(event.target.value)}
            placeholder="Search name, email, phone, city, code"
            className="min-w-72 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          <button
            type="button"
            onClick={refresh}
            disabled={isRefreshing}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:bg-slate-100"
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </button>
          <Link
            href="/organizations/new"
            className="rounded-md bg-violet-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-violet-700"
          >
            Register Clinic
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="px-4 py-3 text-left font-semibold text-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => table.toggleSort(column.key)}
                    className="inline-flex items-center gap-1 hover:text-violet-700"
                  >
                    {column.label}
                    {table.sortKey === column.key ? (
                      <span>{table.sortDirection === "asc" ? "↑" : "↓"}</span>
                    ) : null}
                  </button>
                </th>
              ))}
              <th className="px-4 py-3 text-right font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {table.organizations.map((organization) => {
              const id = getOrganizationId(organization);
              const name = getOrganizationName(organization);

              return (
                <tr key={id || name} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-950">
                    {id ? (
                      <Link href={`/organizations/${id}`} className="hover:underline">
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {organization.Code || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {organization.Email || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {organization.Mobile || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {[organization.City, organization.State]
                      .filter(Boolean)
                      .join(", ") || "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {organization.ModifiedDatetime
                      ? new Date(organization.ModifiedDatetime).toLocaleString()
                      : "-"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      {id ? (
                        <>
                          <Link
                            href={`/organizations/${id}/edit`}
                            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Edit
                          </Link>
                          <DeleteOrganizationButton
                            organizationID={id}
                            organizationName={name}
                          />
                        </>
                      ) : (
                        <span className="text-slate-400">No ID</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {table.organizations.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-base font-medium text-slate-900">
            No organizations found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try a different search term or register a new clinic.
          </p>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-500">
          Page {table.page} of {table.totalPages}
        </div>
        <div className="flex items-center gap-2">
          <select
            value={table.pageSize}
            onChange={(event) => table.setPageSize(Number(event.target.value))}
            className="rounded-md border border-slate-300 px-2 py-2 text-sm"
          >
            {ORGANIZATION_PAGE_SIZE_OPTIONS.map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                {pageSize} / page
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => table.setPage(Math.max(1, table.page - 1))}
            disabled={table.page === 1}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:text-slate-300"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => table.setPage(Math.min(table.totalPages, table.page + 1))}
            disabled={table.page === table.totalPages}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:text-slate-300"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
