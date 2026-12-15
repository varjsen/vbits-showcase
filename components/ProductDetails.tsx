import type { ReactNode } from "react";
import { Catalog } from "@/components/Catalog";
import { Environments } from "@/components/Environments";
import { OfferingSection } from "@/components/OfferingSection";
import { productLines, type ProductLine } from "@/data/products";

const specialSections: Partial<
  Record<string, (props: { line: ProductLine }) => ReactNode>
> = {
  datasets: Catalog,
  environments: Environments,
};

export function ProductDetails() {
  return (
    <>
      {productLines.map((line) => {
        const Special = specialSections[line.id];
        if (Special) return <Special key={line.id} line={line} />;
        return <OfferingSection key={line.id} line={line} />;
      })}
    </>
  );
}
