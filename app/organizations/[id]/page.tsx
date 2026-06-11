import { notFound } from "next/navigation";

import { OrganizationDetails } from "@/src/features/organizations/components/organization-details";
import {
  getOrganizationByID,
  getPreferencesForPatient,
} from "@/src/features/organizations/services/organization.service";

export const dynamic = "force-dynamic";

export default async function OrganizationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [organization, preferences] = await Promise.all([
    getOrganizationByID(id),
    getPreferencesForPatient().catch(() => undefined),
  ]);

  if (!organization) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <OrganizationDetails
          organization={organization}
          preferences={preferences}
        />
      </div>
    </main>
  );
}
