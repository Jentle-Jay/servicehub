export default function Home() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 md:text-6xl">
          Find Trusted Services Near You
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          ServiceHub helps customers connect with trusted
          professionals for home, business, and personal
          services.
        </p>

        <div className="mt-8">
          <button className="rounded-lg bg-slate-900 px-6 py-3 text-white">
            Get Started
          </button>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-3xl font-semibold">
          Why ServiceHub?
        </h2>

        <p className="mt-4 text-slate-600">
          Browse service providers, compare options,
          and hire with confidence.
        </p>
      </section>
    </section>
  );
}