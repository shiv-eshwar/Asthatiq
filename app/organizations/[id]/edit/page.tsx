import Link from "next/link";
import { notFound } from "next/navigation";

import { OrganizationForm } from "@/src/features/organizations/forms/organization-form";
import { getOrganizationByID } from "@/src/features/organizations/services/organization.service";
import { fromOrganizationDto } from "@/src/features/organizations/schemas/organization.schema";

export const dynamic = "force-dynamic";

export default async function EditOrganizationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const organization = await getOrganizationByID(id);

  if (!organization) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-violet-700">
              Organization Update
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Edit {organization.Name ?? organization.OrganisationName ?? "Clinic"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Existing Clinicea values are prefilled. Save is enabled once a
              field changes and validation passes.
            </p>
          </div>
          <Link
            href={`/organizations/${id}`}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white"
          >
            Back to Details
          </Link>
        </div>

        <OrganizationForm
          mode="update"
          initialValues={fromOrganizationDto(organization)}
        />
      </div>
    </main>
  );
}
