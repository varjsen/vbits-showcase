import { DataField } from "@/components/DataField";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <DataField />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.42)_42%,rgba(0,0,0,0.12)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-black" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-24 text-center">
        <p className="hero-rise lbl">AI solutions</p>
        <h1 className="hero-rise hero-rise-2 mt-6 pl-[0.18em] text-[clamp(4.4rem,13vw,10.75rem)] font-medium uppercase leading-none tracking-[0.18em]">
          vbits
        </h1>
        <div className="hero-rise hero-rise-3 mx-auto mt-8 max-w-2xl">
          <p className="text-lg font-light leading-relaxed text-white/80 sm:text-xl">
            We help teams build, train, and evaluate AI.
          </p>
          <p className="mt-3 text-base font-light leading-relaxed text-white/75 sm:text-lg">
            Synthetic datasets, training environments, and custom data work.
          </p>
        </div>
        <div className="hero-rise hero-rise-4 mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a href="#products" className="btn btn-solid w-full sm:w-auto">
            View products
          </a>
          <a href="#request" className="btn btn-line w-full sm:w-auto">
            Start a request
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 grid grid-cols-3 items-end px-5 md:px-10">
        <p className="lbl hidden sm:block">Build and train</p>
        <div className="col-start-2 flex justify-center">
          <span className="scroll-line" />
        </div>
        <p className="lbl hidden text-right sm:block">Built to order</p>
      </div>
    </section>
  );
}
