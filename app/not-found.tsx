import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col justify-end px-5 pb-20 pt-32 md:px-10">
      <p className="lbl">404</p>
      <h1 className="mt-6 max-w-3xl text-[clamp(3rem,8vw,6rem)] font-medium uppercase leading-[0.9] tracking-[0.08em]">
        Not in the catalog
      </h1>
      <p className="mt-6 max-w-md text-base font-light leading-relaxed text-white/75">
        That page is not part of this site.
      </p>
      <div className="mt-10">
        <Link href="/" className="btn btn-solid">
          Back to vbits
        </Link>
      </div>
    </section>
  );
}
