"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { deleteOrganizationAction } from "../services/organization.actions";

interface DeleteOrganizationButtonProps {
  organizationID: string;
  organizationName: string;
  redirectToList?: boolean;
}

export function DeleteOrganizationButton({
  organizationID,
  organizationName,
  redirectToList = false,
}: DeleteOrganizationButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function onDelete() {
    startTransition(async () => {
      const result = await deleteOrganizationAction(organizationID);

      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      setIsOpen(false);
      router.refresh();

      if (redirectToList) {
        router.push("/organizations");
      }
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
      >
        Delete
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-slate-950">
              Delete organization?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              This will delete {organizationName} in Clinicea. This action should
              only be used when the clinic record is no longer valid.
            </p>
            <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Deleting an organization may affect downstream appointment booking,
              patient journey, and consultation flows that rely on organization
              preferences.
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onDelete}
                disabled={isPending}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:bg-slate-300"
              >
                {isPending ? "Deleting..." : "Delete organization"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
