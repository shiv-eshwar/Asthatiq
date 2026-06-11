import { createCliniceaClient } from "@/src/lib/clinicea-client";

import type {
  DTOOrganizationBase,
  DTOPreferencesForPatient,
} from "../dto/organization.dto";

const client = createCliniceaClient();

export interface GetOrganizationChangesParams {
  lastSyncDTime?: string;
  pageNo?: number;
  pageSize?: number;
}

export async function getOrganizationChanges({
  lastSyncDTime = "1900-12-31T06:30:00",
  pageNo = 1,
  pageSize = 25,
}: GetOrganizationChangesParams = {}) {
  return client.request<DTOOrganizationBase[]>(
    "/api/v3/organization/getChanges",
    {
      query: {
        lastSyncDTime,
        pageNo,
        pageSize,
      },
    }
  );
}

export async function getOrganizationByID(organizationID: string) {
  return client.request<DTOOrganizationBase>(
    "/api/v3/organization/getOrganizationByID",
    {
      query: { organizationID },
    }
  );
}

export async function getPreferencesForPatient() {
  return client.request<DTOPreferencesForPatient>(
    "/api/v3/organization/getPreferencesForPatient"
  );
}

export async function createOrganizationFull(
  objOrganization: DTOOrganizationBase
) {
  return client.request<DTOOrganizationBase, DTOOrganizationBase>(
    "/api/v3/organization/createOrganizationFull",
    {
      method: "POST",
      body: objOrganization,
    }
  );
}

export async function updateOrganization(objOrganization: DTOOrganizationBase) {
  return client.request<DTOOrganizationBase, DTOOrganizationBase>(
    "/api/v3/organization/updateOrganization",
    {
      method: "PUT",
      body: objOrganization,
    }
  );
}

export async function deleteOrganization(organizationID: string) {
  return client.request<boolean>("/api/v3/organization/delete", {
    method: "DELETE",
    query: { organizationID },
  });
}
