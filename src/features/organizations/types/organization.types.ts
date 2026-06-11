import type { DTOOrganizationBase } from "../dto/organization.dto";

export type OrganizationSummary = Pick<
  DTOOrganizationBase,
  | "ID"
  | "OrganisationID"
  | "Name"
  | "OrganisationName"
  | "Code"
  | "Email"
  | "Mobile"
  | "City"
  | "State"
  | "Country"
  | "ModifiedDatetime"
  | "DataStatusValue"
>;

export interface OrganizationSectionItem {
  label: string;
  value?: string | number | boolean | null;
}
