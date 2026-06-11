import type { DTOOrganizationBase } from "../dto/organization.dto";

export type OrganizationSortKey =
  | "Name"
  | "Code"
  | "Email"
  | "Mobile"
  | "City"
  | "ModifiedDatetime";

export type SortDirection = "asc" | "desc";

export function getOrganizationId(organization: DTOOrganizationBase): string {
  return organization.ID ?? organization.OrganisationID ?? "";
}

export function getOrganizationName(organization: DTOOrganizationBase): string {
  return organization.Name ?? organization.OrganisationName ?? "Unnamed clinic";
}

export function filterOrganizations(
  organizations: DTOOrganizationBase[],
  query: string
): DTOOrganizationBase[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return organizations;
  }

  return organizations.filter((organization) =>
    [
      organization.Name,
      organization.OrganisationName,
      organization.Email,
      organization.Mobile,
      organization.City,
      organization.Code,
    ]
      .filter(Boolean)
      .some((value) => value?.toLowerCase().includes(normalizedQuery))
  );
}

export function sortOrganizations(
  organizations: DTOOrganizationBase[],
  key: OrganizationSortKey,
  direction: SortDirection
): DTOOrganizationBase[] {
  const directionMultiplier = direction === "asc" ? 1 : -1;

  return [...organizations].sort((left, right) => {
    const leftValue = String(left[key] ?? "").toLowerCase();
    const rightValue = String(right[key] ?? "").toLowerCase();

    return leftValue.localeCompare(rightValue) * directionMultiplier;
  });
}

export function paginateOrganizations(
  organizations: DTOOrganizationBase[],
  page: number,
  pageSize: number
): DTOOrganizationBase[] {
  const safePage = Math.max(1, page);
  const start = (safePage - 1) * pageSize;

  return organizations.slice(start, start + pageSize);
}
