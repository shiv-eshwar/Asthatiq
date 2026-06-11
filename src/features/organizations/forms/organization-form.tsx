"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { toast } from "sonner";

import { COUNTRY_CODE_OPTIONS } from "../constants/organization-fields";
import {
  createOrganizationAction,
  updateOrganizationAction,
} from "../services/organization.actions";
import {
  defaultOrganizationFormValues,
  organizationFormSchema,
  type OrganizationFormValues,
} from "../schemas/organization.schema";

interface OrganizationFormProps {
  mode: "create" | "update";
  initialValues?: OrganizationFormValues;
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-1 text-sm text-red-600">{message}</p>;
}

function TextInput({
  label,
  required,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">
        {label}
        {required ? <span className="text-red-600"> *</span> : null}
      </span>
      <input
        {...props}
        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
      />
      <FieldError message={error} />
    </label>
  );
}

function TextArea({
  label,
  error,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <textarea
        {...props}
        className="mt-1 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
      />
      <FieldError message={error} />
    </label>
  );
}

function CountryPhoneInput({
  label,
  required,
  codeRegistration,
  phoneRegistration,
  error,
}: {
  label: string;
  required?: boolean;
  codeRegistration: UseFormRegisterReturn;
  phoneRegistration: UseFormRegisterReturn;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">
        {label}
        {required ? <span className="text-red-600"> *</span> : null}
      </span>
      <div className="mt-1 grid grid-cols-[88px_1fr]">
        <select
          {...codeRegistration}
          className="rounded-l-md border border-r-0 border-slate-300 bg-white px-2 py-2 text-sm outline-none focus:border-violet-500"
        >
          {COUNTRY_CODE_OPTIONS.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
        <input
          {...phoneRegistration}
          className="rounded-r-md border border-slate-300 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        />
      </div>
      <FieldError message={error} />
    </label>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-slate-900">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

export function OrganizationForm({
  mode,
  initialValues = defaultOrganizationFormValues,
}: OrganizationFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<OrganizationFormValues>({
    resolver: zodResolver(organizationFormSchema),
    defaultValues: initialValues,
  });

  const isUpdate = mode === "update";

  function onSubmit(values: OrganizationFormValues) {
    startTransition(async () => {
      const result = isUpdate
        ? await updateOrganizationAction(values)
        : await createOrganizationAction(values);

      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      router.push(result.id ? `/organizations/${result.id}` : "/organizations");
      router.refresh();
    });
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <Section title="General Information">
        <input type="hidden" {...register("ID")} />
        <TextInput
          label="Name"
          required
          error={errors.Name?.message}
          {...register("Name")}
        />
        <TextInput
          label="Code"
          required
          error={errors.Code?.message}
          {...register("Code")}
        />
        <TextInput label="Circle" {...register("Circle")} />
        <div className="md:col-span-2">
          <TextArea
            label="Description"
            error={errors.Description?.message}
            {...register("Description")}
          />
        </div>
      </Section>

      <Section title="Contact Information">
        <CountryPhoneInput
          label="Mobile"
          required
          codeRegistration={register("MobileCountryCode")}
          phoneRegistration={register("Mobile")}
          error={errors.Mobile?.message}
        />
        <CountryPhoneInput
          label="Phone 1"
          codeRegistration={register("Phone1CountryCode")}
          phoneRegistration={register("Phone1")}
        />
        <CountryPhoneInput
          label="Phone 2"
          codeRegistration={register("Phone2CountryCode")}
          phoneRegistration={register("Phone2")}
        />
        <TextInput label="Skype ID" {...register("SkypeID")} />
        <CountryPhoneInput
          label="Fax"
          codeRegistration={register("FaxCountryCode")}
          phoneRegistration={register("Fax")}
        />
        <TextInput
          label="Email"
          required
          type="email"
          error={errors.Email?.message}
          {...register("Email")}
        />
        <TextInput
          label="Website"
          type="url"
          error={errors.Website?.message}
          {...register("Website")}
        />
        <TextInput
          label="Contact Person"
          {...register("ContactPersonName")}
        />
        <CountryPhoneInput
          label="Contact Person's Mobile"
          codeRegistration={register("ContactPersonMobileCountryCode")}
          phoneRegistration={register("ContactPersonMobile")}
        />
      </Section>

      <Section title="Address Information">
        <TextInput
          label="Address 1"
          required
          error={errors.Address1?.message}
          {...register("Address1")}
        />
        <TextInput label="Address 2" {...register("Address2")} />
        <TextInput label="Address 3" {...register("Address3")} />
        <TextInput
          label="City"
          required
          error={errors.City?.message}
          {...register("City")}
        />
        <TextInput label="Post Code" {...register("PostalCode")} />
        <TextInput label="State" {...register("State")} />
        <TextInput label="Country" {...register("Country")} />
      </Section>

      <Section title="Additional Information">
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" {...register("IsHeadOrganization")} />
          Head organization
        </label>
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" {...register("IsEnableOnlineConsultation")} />
          Enable online consultation
        </label>
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" {...register("IsEnableVideoConsultation")} />
          Enable video consultation
        </label>
        <TextInput
          label="Online URL"
          type="url"
          error={errors.OrganisationOnlineURL?.message}
          {...register("OrganisationOnlineURL")}
        />
        <TextInput
          label="Image Online URL"
          type="url"
          error={errors.OrganisationImageOnlineURL?.message}
          {...register("OrganisationImageOnlineURL")}
        />
        <TextInput
          label="Image Online Name"
          {...register("OrganisationImageOnlineName")}
        />
        <TextInput
          label="Google Map Online URL"
          type="url"
          error={errors.OrganisationGoogleMapOnlineURL?.message}
          {...register("OrganisationGoogleMapOnlineURL")}
        />
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" {...register("IsSyncedFromExternalSource")} />
          Synced from external source
        </label>
        <TextInput
          label="External App Source Name"
          {...register("ExternalAppSourceName")}
        />
        <TextInput
          label="External App Source ID"
          {...register("ExternalAppSourceID")}
        />
      </Section>

      <div className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-200 bg-white/95 p-4 backdrop-blur">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending || (isUpdate && !isDirty)}
          className="rounded-md bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isPending ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}
