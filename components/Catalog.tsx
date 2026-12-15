import Link from "next/link";
import { CategoryVisual } from "@/components/CategoryVisual";
import { DataradeButton } from "@/components/DataradeButton";
import { ProductSection } from "@/components/ProductSection";
import {
  categories,
  datasetsIn,
  formatCount,
} from "@/data/datasets";
import type { ProductLine } from "@/data/products";

export function Catalog({ line }: { line: ProductLine }) {
  return (
    <ProductSection line={line}>
      <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
        {categories.filter((category) => category.featured).map((category) => {
          const items = datasetsIn(category.id);
          return (
            <div key={category.id}>
              <div className="grid items-end gap-8 border-t border-white/15 pt-8 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <p className="lbl">{category.index}</p>
                    <h3 className="mt-4 text-2xl font-medium uppercase tracking-[0.12em] md:text-3xl">
                      {category.name}
                    </h3>
                    <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-white/70">
                      {category.description}
                    </p>
                  </div>
                  <div className="md:col-span-7">
                    <CategoryVisual variant={category.visual} />
                  </div>
              </div>

              <div className="mt-8 border-t border-white/15">
                {items.map((dataset) => (
                    <article
                      key={dataset.slug}
                      className="border-b border-white/15 py-8 md:py-10"
                    >
                      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                            <h4 className="text-balance text-2xl font-medium uppercase tracking-[0.1em] md:text-[1.7rem]">
                              <Link
                                href={`/datasets/${dataset.slug}`}
                                className="draw-link"
                              >
                                {dataset.name}
                              </Link>
                            </h4>
                            <p className="shrink-0 text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
                              {formatCount(dataset.rowCount)} {dataset.rowUnit}
                            </p>
                          </div>
                          <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-white/75">
                            {dataset.summary}
                          </p>
                          <p className="mt-4 font-mono text-[12px] leading-relaxed text-white/75">
                            {dataset.columns.map((column) => column.name).join("  ·  ")}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
                              {dataset.formats.join("  ·  ")}
                            </p>
                            <Link
                              href={`/datasets/${dataset.slug}`}
                              className="draw-link text-[11px] font-medium uppercase tracking-[0.2em] text-white/80"
                            >
                              Schema
                            </Link>
                          </div>
                        </div>
                        <DataradeButton
                          url={dataset.dataradeUrl}
                          className="lg:pt-1"
                        />
                      </div>
                    </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-20 border-t border-white/15 pt-10 md:mt-28">
        <p className="lbl">Also available</p>
        <ul className="mt-6 max-w-3xl divide-y divide-white/15 border-y border-white/15">
          {categories
            .filter((category) => !category.featured)
            .flatMap((category) => datasetsIn(category.id))
            .map((dataset) => (
              <li key={dataset.slug} className="py-5">
                <Link
                  href={`/datasets/${dataset.slug}`}
                  className="draw-link text-sm font-medium uppercase tracking-[0.14em] text-white/85"
                >
                  {dataset.name}
                </Link>
                <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-white/75">
                  {dataset.summary}
                </p>
              </li>
            ))}
        </ul>
      </div>
    </ProductSection>
  );
}
