export const ORGANIZATION_REQUIRED_FIELDS = [
  "Name",
  "Code",
  "Mobile",
  "Email",
  "Address1",
  "City",
] as const;

export const COUNTRY_CODE_OPTIONS = ["+91", "+1", "+44", "+61", "+971"];

export const ORGANIZATION_PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

export const ORGANIZATION_ENDPOINTS = {
  getChanges: "/api/v3/organization/getChanges",
  getOrganizationByID: "/api/v3/organization/getOrganizationByID",
  getPreferencesForPatient: "/api/v3/organization/getPreferencesForPatient",
  createOrganizationFull: "/api/v3/organization/createOrganizationFull",
  updateOrganization: "/api/v3/organization/updateOrganization",
  delete: "/api/v3/organization/delete",
} as const;
