"use client";

import { useMemo, useState } from "react";

import type { DTOOrganizationBase } from "../dto/organization.dto";
import {
  filterOrganizations,
  paginateOrganizations,
  sortOrganizations,
  type OrganizationSortKey,
  type SortDirection,
} from "../components/organization-table.utils";

export function useOrganizationTable(organizations: DTOOrganizationBase[]) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortKey, setSortKey] = useState<OrganizationSortKey>("Name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const filteredOrganizations = useMemo(
    () => filterOrganizations(organizations, query),
    [organizations, query]
  );

  const sortedOrganizations = useMemo(
    () => sortOrganizations(filteredOrganizations, sortKey, sortDirection),
    [filteredOrganizations, sortDirection, sortKey]
  );

  const paginatedOrganizations = useMemo(
    () => paginateOrganizations(sortedOrganizations, page, pageSize),
    [page, pageSize, sortedOrganizations]
  );

  const totalPages = Math.max(1, Math.ceil(sortedOrganizations.length / pageSize));

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery);
    setPage(1);
  }

  function updatePageSize(nextPageSize: number) {
    setPageSize(nextPageSize);
    setPage(1);
  }

  function toggleSort(nextKey: OrganizationSortKey) {
    if (nextKey === sortKey) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(nextKey);
    setSortDirection("asc");
  }

  return {
    query,
    page,
    pageSize,
    sortKey,
    sortDirection,
    totalPages,
    totalResults: sortedOrganizations.length,
    organizations: paginatedOrganizations,
    setPage,
    setQuery: updateQuery,
    setPageSize: updatePageSize,
    toggleSort,
  };
}
