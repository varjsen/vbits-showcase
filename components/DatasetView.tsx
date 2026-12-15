import Link from "next/link";
import { DataradeButton } from "@/components/DataradeButton";
import {
  formatCount,
  getCategory,
  syntheticCommitments,
  type Dataset,
} from "@/data/datasets";

export function DatasetView({ dataset }: { dataset: Dataset }) {
  const category = getCategory(dataset.categoryId);

  return (
    <article className="px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36 lg:px-16">
      <p className="lbl">
        <Link href="/#datasets" className="draw-link text-white/70">
          All datasets
        </Link>
      </p>

      <p className="lbl mt-10">
        {category?.name ?? "Dataset"}
        <span className="px-3 text-white/70">/</span>
        Synthetic
      </p>
      <h1 className="mt-5 max-w-5xl text-balance text-[clamp(2.6rem,6vw,5.4rem)] font-medium uppercase leading-[0.92] tracking-[0.06em]">
        {dataset.name}
      </h1>
      <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-white/80">
        {dataset.description}
      </p>

      <dl className="mt-14 grid grid-cols-1 border-t border-l border-white/15 sm:grid-cols-3">
        <div className="border-r border-b border-white/15 p-6">
          <dt className="lbl">Volume</dt>
          <dd className="mt-4 text-lg font-medium tracking-wide">
            {formatCount(dataset.rowCount)}
            <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
              {dataset.rowUnit}
            </span>
          </dd>
        </div>
        <div className="border-r border-b border-white/15 p-6">
          <dt className="lbl">Formats</dt>
          <dd className="mt-4 text-sm font-medium uppercase tracking-[0.16em]">
            {dataset.formats.join(" · ")}
          </dd>
        </div>
        <div className="border-r border-b border-white/15 p-6">
          <dt className="lbl">Label</dt>
          <dd className="mt-4 text-sm font-medium uppercase tracking-[0.16em]">
            Synthetic
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-6 border-b border-r border-l border-white/15 px-6 py-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="lbl">Purchase</p>
          <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-white/70">
            Sold on Datarade. This site does not take payment.
          </p>
        </div>
        <DataradeButton url={dataset.dataradeUrl} />
      </div>

      <section id="schema" className="mt-20 scroll-mt-28">
        <h2 className="text-2xl font-medium uppercase tracking-[0.14em]">Schema</h2>
        <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-white/75">
          Column preview for the launch specification. Names and types describe
          the file. They are not a sample of rows.
        </p>

        <ul className="mt-8 divide-y divide-white/15 border-y border-white/15 md:hidden">
          {dataset.columns.map((column) => (
            <li key={column.name} className="py-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-sm">{column.name}</span>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/75">
                  {column.type}
                </span>
              </div>
              <p className="mt-2 text-sm font-light leading-relaxed text-white/70">
                {column.description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[40rem] border-t border-white/15 text-left">
            <caption className="sr-only">Columns in {dataset.name}</caption>
            <thead>
              <tr className="border-b border-white/15 text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
                <th scope="col" className="py-3 pr-8 font-medium">
                  Column
                </th>
                <th scope="col" className="py-3 pr-8 font-medium">
                  Type
                </th>
                <th scope="col" className="py-3 font-medium">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {dataset.columns.map((column) => (
                <tr key={column.name} className="border-b border-white/15">
                  <th
                    scope="row"
                    className="py-4 pr-8 font-mono text-sm font-normal text-white"
                  >
                    {column.name}
                  </th>
                  <td className="py-4 pr-8 text-[11px] font-medium uppercase tracking-[0.16em] text-white/75">
                    {column.type}
                  </td>
                  <td className="py-4 text-sm font-light leading-relaxed text-white/75">
                    {column.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-20 grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-medium uppercase tracking-[0.14em]">
            Use
          </h2>
          <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
            {dataset.useCases.map((useCase) => (
              <li
                key={useCase}
                className="py-4 text-sm font-light leading-relaxed text-white/75"
              >
                {useCase}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-medium uppercase tracking-[0.14em]">
            Generation
          </h2>
          <p className="mt-6 text-sm font-light leading-relaxed text-white/75">
            {dataset.note}
          </p>
          <ul className="mt-6 space-y-4">
            {syntheticCommitments.map((point) => (
              <li
                key={point}
                className="border-t border-white/15 pt-4 text-sm font-light leading-relaxed text-white/75"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="mt-16">
        <Link href="/#request" className="draw-link text-sm uppercase tracking-[0.16em]">
          Request a different schema
        </Link>
      </p>
    </article>
  );
}
