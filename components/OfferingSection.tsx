import { ProductSection } from "@/components/ProductSection";
import type { ProductLine } from "@/data/products";

export function OfferingSection({ line }: { line: ProductLine }) {
  const offerings = line.offerings ?? [];

  return (
    <ProductSection line={line}>
      {offerings.length > 0 ? (
        <div className="mt-16 md:mt-20">
          {offerings.map((offering) => (
            <article key={offering.id} className="border-t border-white/15 py-10 md:py-12">
              <h3 className="text-balance text-2xl font-medium uppercase tracking-[0.1em] md:text-3xl">
                {offering.name}
              </h3>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-white/75">
                {offering.summary}
              </p>
              <ul className="mt-8 max-w-2xl divide-y divide-white/15 border-y border-white/15">
                {offering.points.map((point) => (
                  <li
                    key={point}
                    className="py-4 text-sm font-light leading-relaxed text-white/75"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              {offering.note ? (
                <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-white/75">
                  {offering.note}
                </p>
              ) : null}
              <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
                {offering.href ? (
                  <a href={offering.href} className="btn btn-solid w-full sm:w-auto">
                    {offering.hrefLabel}
                  </a>
                ) : null}
                <a href="#request" className="btn btn-line w-full sm:w-auto">
                  Request this work
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </ProductSection>
  );
}
