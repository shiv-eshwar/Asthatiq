"use server";

import { revalidatePath } from "next/cache";

import {
  createOrganizationFull,
  deleteOrganization,
  updateOrganization,
} from "./organization.service";
import {
  organizationFormSchema,
  toOrganizationDto,
  type OrganizationFormValues,
} from "../schemas/organization.schema";

export interface OrganizationActionState {
  ok: boolean;
  message: string;
  id?: string;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unexpected Clinicea error";
}

export async function createOrganizationAction(
  values: OrganizationFormValues
): Promise<OrganizationActionState> {
  const parsed = organizationFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please correct the highlighted organization fields.",
    };
  }

  try {
    const organization = await createOrganizationFull(
      toOrganizationDto(parsed.data)
    );
    revalidatePath("/organizations");

    return {
      ok: true,
      message: "Organization created successfully.",
      id: organization.ID ?? organization.OrganisationID,
    };
  } catch (error) {
    return { ok: false, message: getErrorMessage(error) };
  }
}

export async function updateOrganizationAction(
  values: OrganizationFormValues
): Promise<OrganizationActionState> {
  const parsed = organizationFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please correct the highlighted organization fields.",
    };
  }

  try {
    const organization = await updateOrganization(toOrganizationDto(parsed.data));
    revalidatePath("/organizations");
    revalidatePath(`/organizations/${parsed.data.ID}`);

    return {
      ok: true,
      message: "Organization updated successfully.",
      id: organization.ID ?? organization.OrganisationID ?? parsed.data.ID,
    };
  } catch (error) {
    return { ok: false, message: getErrorMessage(error) };
  }
}

export async function deleteOrganizationAction(
  organizationID: string
): Promise<OrganizationActionState> {
  try {
    await deleteOrganization(organizationID);
    revalidatePath("/organizations");

    return {
      ok: true,
      message: "Organization deleted successfully.",
    };
  } catch (error) {
    return { ok: false, message: getErrorMessage(error) };
  }
}
