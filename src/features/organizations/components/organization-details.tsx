import Link from "next/link";

import type {
  DTOOrganizationBase,
  DTOPreferencesForPatient,
} from "../dto/organization.dto";
import { DeleteOrganizationButton } from "./delete-organization-button";
import { getOrganizationId, getOrganizationName } from "./organization-table.utils";

function DetailSection({
  title,
  items,
}: {
  title: string;
  items: Array<{ label: string; value?: string | number | boolean | null }>;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-slate-950">{title}</h2>
      <dl className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {item.label}
            </dt>
            <dd className="mt-1 text-sm text-slate-900">
              {item.value === undefined || item.value === null || item.value === ""
                ? "-"
                : String(item.value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function OrganizationDetails({
  organization,
  preferences,
}: {
  organization: DTOOrganizationBase;
  preferences?: DTOPreferencesForPatient;
}) {
  const organizationID = getOrganizationId(organization);
  const organizationName = getOrganizationName(organization);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-medium text-violet-700">
            Organization Profile
          </p>
          <h1 className="mt-1 text-3xl font-semibold text-slate-950">
            {organizationName}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            {organization.Description ||
              "Clinicea organization record connected to AesthatiQ."}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/organizations"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Back
          </Link>
          {organizationID ? (
            <>
              <Link
                href={`/organizations/${organizationID}/edit`}
                className="rounded-md bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
              >
                Edit
              </Link>
              <DeleteOrganizationButton
                organizationID={organizationID}
                organizationName={organizationName}
                redirectToList
              />
            </>
          ) : null}
        </div>
      </div>

      <DetailSection
        title="Contact Information"
        items={[
          { label: "Mobile", value: organization.Mobile },
          { label: "Mobile Country Code", value: organization.MobileCountryCode },
          { label: "Email", value: organization.Email },
          { label: "Website", value: organization.Website },
          { label: "Contact Person", value: organization.ContactPersonName },
          {
            label: "Contact Person Mobile",
            value: organization.ContactPersonMobile,
          },
        ]}
      />

      <DetailSection
        title="Address Information"
        items={[
          { label: "Address 1", value: organization.Address1 },
          { label: "Address 2", value: organization.Address2 },
          { label: "Address 3", value: organization.Address3 },
          { label: "City", value: organization.City },
          { label: "State", value: organization.State },
          { label: "Country", value: organization.Country },
          { label: "Postal Code", value: organization.PostalCode },
        ]}
      />

      <DetailSection
        title="Metadata"
        items={[
          { label: "ID", value: organization.ID },
          { label: "Organization ID", value: organization.OrganisationID },
          { label: "Head Organization ID", value: organization.HeadOrganisationID },
          { label: "Code", value: organization.Code },
          { label: "Created", value: organization.CreatedDatetime },
          { label: "Modified", value: organization.ModifiedDatetime },
          { label: "Created Staff", value: organization.CreatedStaffName },
          { label: "Modified Staff", value: organization.ModifiedStaffName },
          { label: "Data Status", value: organization.DataStatusValue },
          { label: "Deleted", value: organization.IsDeleted },
        ]}
      />

      <DetailSection
        title="Preferences"
        items={[
          { label: "Organization", value: preferences?.OrganisationName },
          { label: "Head Organization", value: preferences?.HeadOrganisationName },
          { label: "Timezone", value: preferences?.Timezone },
          { label: "Date Format", value: preferences?.DateFormat },
          { label: "Time Format", value: preferences?.TimeFormat },
          { label: "Currency", value: preferences?.CurrencyName },
          { label: "Currency Symbol", value: preferences?.CurrencySymbol },
          { label: "Language", value: preferences?.Language },
          {
            label: "Patient Mobile Min Length",
            value: preferences?.PatientMobileMinLength,
          },
          {
            label: "Patient Mobile Max Length",
            value: preferences?.PatientMobileMaxLength,
          },
        ]}
      />
    </div>
  );
}
