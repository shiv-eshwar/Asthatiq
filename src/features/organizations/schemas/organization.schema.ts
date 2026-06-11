import { z } from "zod";

import type { DTOOrganizationBase } from "../dto/organization.dto";

const optionalText = z.string().trim().optional().or(z.literal(""));
const optionalUrl = z
  .string()
  .trim()
  .url("Enter a valid URL")
  .optional()
  .or(z.literal(""));
const requiredEmail = z.string().trim().superRefine((value, context) => {
  if (!value) {
    context.addIssue({
      code: "custom",
      message: "Email is required",
    });
    return;
  }

  if (!z.email().safeParse(value).success) {
    context.addIssue({
      code: "custom",
      message: "Enter a valid email address",
    });
  }
});

export const organizationFormSchema = z.object({
  ID: optionalText,
  Name: z.string().trim().min(1, "Organization name is required"),
  Code: z.string().trim().min(1, "Organization code is required"),
  Circle: optionalText,
  Description: optionalText,
  Address1: z.string().trim().min(1, "Address 1 is required"),
  Address2: optionalText,
  Address3: optionalText,
  City: z.string().trim().min(1, "City is required"),
  PostalCode: optionalText,
  State: optionalText,
  Country: optionalText,
  MobileCountryCode: z.string().trim(),
  Mobile: z.string().trim().min(1, "Mobile number is required"),
  Phone1CountryCode: z.string().trim(),
  Phone1: optionalText,
  Phone2CountryCode: z.string().trim(),
  Phone2: optionalText,
  SkypeID: optionalText,
  FaxCountryCode: z.string().trim(),
  Fax: optionalText,
  Email: requiredEmail,
  Website: optionalUrl,
  ContactPersonName: optionalText,
  ContactPersonMobileCountryCode: z.string().trim(),
  ContactPersonMobile: optionalText,
  IsHeadOrganization: z.boolean(),
  IsEnableOnlineConsultation: z.boolean(),
  IsEnableVideoConsultation: z.boolean(),
  OrganisationOnlineURL: optionalUrl,
  OrganisationImageOnlineURL: optionalUrl,
  OrganisationImageOnlineName: optionalText,
  OrganisationGoogleMapOnlineURL: optionalUrl,
  IsSyncedFromExternalSource: z.boolean(),
  ExternalAppSourceName: optionalText,
  ExternalAppSourceID: optionalText,
});

export type OrganizationFormValues = z.infer<typeof organizationFormSchema>;

export const defaultOrganizationFormValues: OrganizationFormValues = {
  ID: "",
  Name: "",
  Code: "",
  Circle: "",
  Description: "",
  Address1: "",
  Address2: "",
  Address3: "",
  City: "",
  PostalCode: "",
  State: "",
  Country: "",
  MobileCountryCode: "+91",
  Mobile: "",
  Phone1CountryCode: "+91",
  Phone1: "",
  Phone2CountryCode: "+91",
  Phone2: "",
  SkypeID: "",
  FaxCountryCode: "+91",
  Fax: "",
  Email: "",
  Website: "",
  ContactPersonName: "",
  ContactPersonMobileCountryCode: "+91",
  ContactPersonMobile: "",
  IsHeadOrganization: false,
  IsEnableOnlineConsultation: false,
  IsEnableVideoConsultation: false,
  OrganisationOnlineURL: "",
  OrganisationImageOnlineURL: "",
  OrganisationImageOnlineName: "",
  OrganisationGoogleMapOnlineURL: "",
  IsSyncedFromExternalSource: false,
  ExternalAppSourceName: "",
  ExternalAppSourceID: "",
};

function compactDto(dto: DTOOrganizationBase): DTOOrganizationBase {
  return Object.fromEntries(
    Object.entries(dto).filter(([, value]) => value !== undefined && value !== "")
  ) as DTOOrganizationBase;
}

export function toOrganizationDto(
  values: OrganizationFormValues
): DTOOrganizationBase {
  return compactDto({
    ID: values.ID,
    Name: values.Name,
    Code: values.Code,
    Description: values.Description,
    Address1: values.Address1,
    Address2: values.Address2,
    Address3: values.Address3,
    City: values.City,
    PostalCode: values.PostalCode,
    State: values.State,
    Country: values.Country,
    Mobile: values.Mobile,
    MobileCountryCode: values.MobileCountryCode,
    Email: values.Email,
    Website: values.Website,
    ContactPersonName: values.ContactPersonName,
    ContactPersonMobile: values.ContactPersonMobile,
    ContactPersonMobileCountryCode: values.ContactPersonMobileCountryCode,
    IsHeadOrganization: values.IsHeadOrganization,
    IsEnableOnlineConsultation: values.IsEnableOnlineConsultation,
    IsEnableVideoConsultation: values.IsEnableVideoConsultation,
    OrganisationOnlineURL: values.OrganisationOnlineURL,
    OrganisationImageOnlineURL: values.OrganisationImageOnlineURL,
    OrganisationImageOnlineName: values.OrganisationImageOnlineName,
    OrganisationGoogleMapOnlineURL: values.OrganisationGoogleMapOnlineURL,
    IsSyncedFromExternalSource: values.IsSyncedFromExternalSource,
    ExternalAppSourceName: values.ExternalAppSourceName,
    ExternalAppSourceID: values.ExternalAppSourceID,
  });
}

export function fromOrganizationDto(
  organization?: DTOOrganizationBase
): OrganizationFormValues {
  return {
    ...defaultOrganizationFormValues,
    ID: organization?.ID ?? organization?.OrganisationID ?? "",
    Name: organization?.Name ?? organization?.OrganisationName ?? "",
    Code: organization?.Code ?? "",
    Description: organization?.Description ?? "",
    Address1: organization?.Address1 ?? "",
    Address2: organization?.Address2 ?? "",
    Address3: organization?.Address3 ?? "",
    City: organization?.City ?? "",
    PostalCode: organization?.PostalCode ?? "",
    State: organization?.State ?? "",
    Country: organization?.Country ?? "",
    Mobile: organization?.Mobile ?? "",
    MobileCountryCode: organization?.MobileCountryCode ?? "+91",
    Email: organization?.Email ?? "",
    Website: organization?.Website ?? "",
    ContactPersonName: organization?.ContactPersonName ?? "",
    ContactPersonMobile: organization?.ContactPersonMobile ?? "",
    ContactPersonMobileCountryCode:
      organization?.ContactPersonMobileCountryCode ?? "+91",
    IsHeadOrganization: organization?.IsHeadOrganization ?? false,
    IsEnableOnlineConsultation:
      organization?.IsEnableOnlineConsultation ?? false,
    IsEnableVideoConsultation:
      organization?.IsEnableVideoConsultation ?? false,
    OrganisationOnlineURL: organization?.OrganisationOnlineURL ?? "",
    OrganisationImageOnlineURL: organization?.OrganisationImageOnlineURL ?? "",
    OrganisationImageOnlineName: organization?.OrganisationImageOnlineName ?? "",
    OrganisationGoogleMapOnlineURL:
      organization?.OrganisationGoogleMapOnlineURL ?? "",
    IsSyncedFromExternalSource:
      organization?.IsSyncedFromExternalSource ?? false,
    ExternalAppSourceName: organization?.ExternalAppSourceName ?? "",
    ExternalAppSourceID: organization?.ExternalAppSourceID ?? "",
  };
}
