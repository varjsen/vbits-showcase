import type { ReactNode } from "react";
import type { ProductLine } from "@/data/products";

export function ProductSection({
  line,
  children,
}: {
  line: ProductLine;
  children?: ReactNode;
}) {
  const headingId = `${line.id}-heading`;

  return (
    <section
      id={line.id}
      aria-labelledby={headingId}
      className="scroll-mt-24 border-t border-white/15 px-5 py-24 md:px-10 md:py-36 lg:px-16"
    >
      <header className="max-w-4xl">
        <p className="lbl">Product {line.index}</p>
        <h2
          id={headingId}
          className="mt-6 text-balance text-[clamp(2.6rem,6vw,4.75rem)] font-medium uppercase leading-[0.9] tracking-[0.08em]"
        >
          {line.name}
        </h2>
        <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/75 sm:text-lg">
          {line.intro ?? line.summary}
        </p>
      </header>
      {children}
    </section>
  );
}
