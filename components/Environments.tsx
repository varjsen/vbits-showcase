import { CategoryVisual } from "@/components/CategoryVisual";
import { ProductSection } from "@/components/ProductSection";
import {
  environmentProducts,
  type EnvironmentProduct,
  type ProductLine,
} from "@/data/products";

function EnvironmentCard({
  product,
  index,
  total,
}: {
  product: EnvironmentProduct;
  index: number;
  total: number;
}) {
  const label = total > 1 ? String(index + 1).padStart(2, "0") : "Environment";

  return (
    <div id={product.id} className="mt-16 scroll-mt-24 md:mt-24">
      <div className="grid items-end gap-8 border-t border-white/15 pt-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="lbl">{label}</p>
          <h3 className="mt-4 text-balance text-[clamp(2rem,4.2vw,3.4rem)] font-medium uppercase leading-[0.95] tracking-[0.08em]">
            {product.name}
          </h3>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/80 sm:text-lg">
            {product.summary}
          </p>
          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-white/75">
            {product.version}
          </p>
        </div>
        <div className="md:col-span-5">
          <CategoryVisual variant="ledger" />
        </div>
      </div>

      <div className="mt-8 grid gap-10 border-t border-white/15 pt-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="lbl">Inside</p>
          <ul className="mt-4 max-w-xl divide-y divide-white/15 border-y border-white/15">
            {product.includes.map((item) => (
              <li
                key={item}
                className="py-4 text-sm font-light leading-relaxed text-white/75"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
            Exports {product.exports.join("  ·  ")}
          </p>
        </div>

        <div className="lg:col-span-5">
          <p className="lbl">Use</p>
          <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
            {product.useCases.map((item) => (
              <li
                key={item}
                className="py-4 text-sm font-light leading-relaxed text-white/75"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-light leading-relaxed text-white/75">
            {product.buyers}
          </p>
          <p className="mt-4 text-sm font-light leading-relaxed text-white/75">
            {product.sample}
          </p>
          <a href={product.sampleHref} className="btn btn-solid mt-8 w-full sm:w-auto">
            {product.sampleCta}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Environments({ line }: { line: ProductLine }) {
  return (
    <ProductSection line={line}>
      {environmentProducts.map((product, index) => (
        <EnvironmentCard
          key={product.id}
          product={product}
          index={index}
          total={environmentProducts.length}
        />
      ))}
    </ProductSection>
  );
}
