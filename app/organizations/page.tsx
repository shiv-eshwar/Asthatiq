import Link from "next/link";

import { OrganizationAuthError } from "@/src/features/organizations/components/organization-auth-error";
import { OrganizationTable } from "@/src/features/organizations/components/organization-table";
import { getOrganizationChanges } from "@/src/features/organizations/services/organization.service";
import { CliniceaApiError } from "@/src/lib/clinicea-client";

export const dynamic = "force-dynamic";

export default async function OrganizationsPage() {
  const result = await getOrganizationChanges()
    .then((organizations) => ({ organizations, error: null }))
    .catch((error) => ({
      organizations: [],
      error,
    }));

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-violet-700">
              Clinicea Integration
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Organizations
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Register, search, update, and manage clinic organizations using
              Clinicea as the backend of record.
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 hover:text-violet-700"
          >
            AesthatiQ Home
          </Link>
        </div>

        {result.error instanceof CliniceaApiError &&
        result.error.status === 401 ? (
          <OrganizationAuthError message="Clinicea rejected the current credentials while loading the organization list." />
        ) : result.error ? (
          <OrganizationAuthError message="AesthatiQ could not load organizations from Clinicea. Check the API base URL, credentials, and network access." />
        ) : (
          <OrganizationTable organizations={result.organizations} />
        )}
      </div>
    </main>
  );
}
