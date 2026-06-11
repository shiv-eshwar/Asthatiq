import Link from "next/link";

import { OrganizationForm } from "@/src/features/organizations/forms/organization-form";

export default function NewOrganizationPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-violet-700">
              Clinic Onboarding
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Register Organization
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Form fields are based on Clinicea&apos;s Organization Details screen
              and the DTOOrganizationBase contract.
            </p>
          </div>
          <Link
            href="/organizations"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white"
          >
            Back to List
          </Link>
        </div>

        <OrganizationForm mode="create" />
      </div>
    </main>
  );
}
