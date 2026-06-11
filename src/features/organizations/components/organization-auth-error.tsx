export function OrganizationAuthError({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-950 shadow-sm">
      <h2 className="text-lg font-semibold">Clinicea authorization failed</h2>
      <p className="mt-2 text-sm leading-6">{message}</p>
      <div className="mt-4 rounded-lg bg-white/70 p-4 text-sm">
        Check that `.env` contains a valid Clinicea session token, then restart
        `npm run dev` so Next.js reloads the server environment.
      </div>
    </div>
  );
}
