import { describe, expect, it } from "vitest";

import {
  filterOrganizations,
  paginateOrganizations,
  sortOrganizations,
} from "../components/organization-table.utils";
import type { DTOOrganizationBase } from "../dto/organization.dto";

const organizations: DTOOrganizationBase[] = [
  {
    ID: "1",
    Name: "Tamira Chennai",
    Code: "TAM-CHN",
    Email: "clinic@tamira.example",
    Mobile: "9876543210",
    City: "Chennai",
  },
  {
    ID: "2",
    Name: "AesthatiQ Mumbai",
    Code: "AQ-MUM",
    Email: "hello@aesthatiq.example",
    Mobile: "9123456780",
    City: "Mumbai",
  },
];

describe("organization table utilities", () => {
  it("filters by name, email, phone, city, and organization code", () => {
    expect(filterOrganizations(organizations, "tamira")).toHaveLength(1);
    expect(filterOrganizations(organizations, "hello@")).toHaveLength(1);
    expect(filterOrganizations(organizations, "912345")).toHaveLength(1);
    expect(filterOrganizations(organizations, "mumbai")).toHaveLength(1);
    expect(filterOrganizations(organizations, "TAM-CHN")).toHaveLength(1);
  });

  it("sorts organizations by selected columns without mutating input", () => {
    const sorted = sortOrganizations(organizations, "Name", "asc");

    expect(sorted.map((organization) => organization.Name)).toEqual([
      "AesthatiQ Mumbai",
      "Tamira Chennai",
    ]);
    expect(organizations[0]?.Name).toBe("Tamira Chennai");
  });

  it("paginates organizations with 1-based page numbers", () => {
    expect(paginateOrganizations(organizations, 1, 1)).toEqual([
      organizations[0],
    ]);
    expect(paginateOrganizations(organizations, 2, 1)).toEqual([
      organizations[1],
    ]);
  });
});
