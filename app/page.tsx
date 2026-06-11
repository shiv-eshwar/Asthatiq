import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
            AesthatiQ
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            Clinicea-backed clinic onboarding and organization management.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Sprint 1 connects the clinic registration and management workflow to
            Clinicea&apos;s Organization APIs while keeping Clinicea as the
            backend of record.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/organizations"
            className="rounded-2xl border border-white/10 bg-white/10 p-6 transition hover:bg-white/15"
          >
            <h2 className="text-xl font-semibold">View Organizations</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Search, sort, paginate, refresh, update, and delete Clinicea
              organization records.
            </p>
          </Link>
          <Link
            href="/organizations/new"
            className="rounded-2xl border border-violet-300/30 bg-violet-500 p-6 text-white transition hover:bg-violet-400"
          >
            <h2 className="text-xl font-semibold">Register Clinic</h2>
            <p className="mt-2 text-sm leading-6 text-violet-50">
              Open the Clinicea-aligned Organization Details form for new clinic
              onboarding.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
