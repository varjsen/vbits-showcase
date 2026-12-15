import { CategoryVisual } from "@/components/CategoryVisual";
import { SectionHeading } from "@/components/SectionHeading";
import { productLines } from "@/data/products";

export function ProductLines() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-24 border-t border-white/15 px-5 py-24 md:px-10 md:py-36 lg:px-16"
    >
      <SectionHeading id="products-heading" index="01" kicker="Work" title="Products">
        Synthetic datasets, training and evaluation environments, and custom
        data work.
      </SectionHeading>

      <ol className="mt-16 grid border-t border-white/15 md:mt-20 md:grid-cols-3">
        {productLines.map((line) => (
          <li
            key={line.id}
            className="flex flex-col border-b border-white/15 py-10 md:border-b-0 md:border-r md:px-8 md:py-12 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
          >
            <p className="lbl">{line.index}</p>
            <h3 className="mt-8 text-balance text-xl font-medium uppercase leading-tight tracking-[0.1em]">
              <a href={line.href} className="draw-link">
                {line.name}
              </a>
            </h3>
            <p className="mt-4 text-sm font-light leading-relaxed text-white/75">
              {line.summary}
            </p>
            {line.links && line.links.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {line.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="draw-link text-[11px] font-medium uppercase tracking-[0.2em] text-white/80"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-auto pt-8">
              <CategoryVisual variant={line.visual} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
