import { describe, expect, it } from "vitest";

import {
  organizationFormSchema,
  toOrganizationDto,
} from "../schemas/organization.schema";

describe("organizationFormSchema", () => {
  it("requires the fields marked mandatory in the Clinicea organization UI", () => {
    const result = organizationFormSchema.safeParse({
      Name: "",
      Code: "",
      Mobile: "",
      Email: "",
      Address1: "",
      City: "",
    });

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors).toMatchObject({
      Name: ["Organization name is required"],
      Code: ["Organization code is required"],
      Mobile: ["Mobile number is required"],
      Email: ["Email is required"],
      Address1: ["Address 1 is required"],
      City: ["City is required"],
    });
  });

  it("maps UI-only fields out of the Clinicea DTO payload", () => {
    const dto = toOrganizationDto({
      Name: "Tamira Aesthetics",
      Code: "TAM-001",
      Circle: "Chennai South",
      Description: "Main onboarding clinic",
      MobileCountryCode: "+91",
      Mobile: "9876543210",
      Email: "ops@tamira.example",
      Address1: "12 Clinic Road",
      City: "Chennai",
      Phone1CountryCode: "+91",
      Phone1: "044123456",
      Phone2CountryCode: "+91",
      Phone2: "",
      FaxCountryCode: "+91",
      Fax: "",
      ContactPersonMobileCountryCode: "+91",
      ContactPersonMobile: "",
      SkypeID: "",
      Website: "https://tamira.example",
      ContactPersonName: "Clinic Admin",
      Address2: "",
      Address3: "",
      State: "Tamil Nadu",
      Country: "India",
      PostalCode: "600001",
      IsHeadOrganization: false,
      IsEnableOnlineConsultation: true,
      IsEnableVideoConsultation: false,
      OrganisationOnlineURL: "",
      OrganisationImageOnlineURL: "",
      OrganisationImageOnlineName: "",
      OrganisationGoogleMapOnlineURL: "",
      IsSyncedFromExternalSource: false,
      ExternalAppSourceName: "",
      ExternalAppSourceID: "",
    });

    expect(dto).toMatchObject({
      Name: "Tamira Aesthetics",
      Code: "TAM-001",
      MobileCountryCode: "+91",
      Mobile: "9876543210",
      Email: "ops@tamira.example",
      Address1: "12 Clinic Road",
      City: "Chennai",
    });
    expect(dto).not.toHaveProperty("Circle");
    expect(dto).not.toHaveProperty("Phone1");
    expect(dto).not.toHaveProperty("SkypeID");
  });
});
