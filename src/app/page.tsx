export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
        Graduation project · Prototype
      </p>
      <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
        GreenByte Bazaar
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
        An e-commerce concept exploring product discovery and compatibility.
        This web client is an early prototype and is not a live shopping
        service.
      </p>
      <div className="mt-10 rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Project status</h2>
        <p className="mt-2 leading-7 text-muted-foreground">
          The web interface is still at the starter stage. Product listings,
          compatibility checks, and messaging are not implemented here.
        </p>
      </div>
    </main>
  );
}
