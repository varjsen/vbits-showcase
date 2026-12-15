import { SectionHeading } from "@/components/SectionHeading";
import { dataradePolicyUrl, syntheticCommitments } from "@/data/datasets";

const steps = [
  {
    index: "01",
    title: "Request",
    body: "Share the product, the fields or the tasks, the volume, the format, and the use case.",
  },
  {
    index: "02",
    title: "Build",
    body: "A synthetic dataset or environment is generated to that specification. A public-record feed is collected from the published source and structured.",
  },
  {
    index: "03",
    title: "Check",
    body: "The schema, the labels, the reconciliation, or the source check is recorded, along with the methods and the limitations.",
  },
  {
    index: "04",
    title: "Deliver",
    body: "Synthetic files ship marked as synthetic. Listed datasets are sold on Datarade. Environments and custom work are sent on request.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-24 border-t border-white/15 px-5 py-24 md:px-10 md:py-36 lg:px-16"
    >
      <SectionHeading
          id="process-heading"
          index="02"
          kicker="Process"
          title={
            <>
              How it
              <br />
              works
            </>
          }
        >
          A dataset, an environment, or a custom feed, from a specification to
          delivery.
      </SectionHeading>

      <ol className="mt-16 grid border-t border-white/15 md:mt-20 md:grid-cols-4">
        {steps.map((step) => (
          <li
            key={step.index}
            className="border-b border-white/15 py-10 md:border-b-0 md:border-r md:px-8 md:py-12 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
          >
            <p className="lbl">{step.index}</p>
              <h3 className="mt-10 text-xl font-medium uppercase tracking-[0.16em]">
                {step.title}
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-white/75">
                {step.body}
              </p>
          </li>
        ))}
      </ol>

      <div className="mt-20 max-w-3xl md:mt-28">
          <h3 className="text-2xl font-medium uppercase tracking-[0.14em] md:text-3xl">
            Synthetic, on the record
          </h3>
          <p className="mt-4 text-sm font-light leading-relaxed text-white/75 sm:text-base">
            These points apply to synthetic datasets and to Company in a box.
          </p>
          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {syntheticCommitments.map((point) => (
              <li
                key={point}
                className="py-5 text-sm font-light leading-relaxed text-white/75 sm:text-base"
              >
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-light leading-relaxed text-white/75">
            Public-record feeds are compiled from published sources. They are
            not synthetic, and the delivery says so. The DOT asphalt sample is
            one of those feeds.
          </p>
          <p className="mt-6 text-sm font-light leading-relaxed text-white/80">
            Datarade&apos;s synthetic data policy asks for the same three things:
            disclose synthetic data in the title and description, label it
            clearly, and document the generation methods and algorithms.{" "}
            <a
              href={dataradePolicyUrl}
              className="draw-link text-white/85"
              target="_blank"
              rel="noopener noreferrer"
            >
              Publishing policies, section 4.4
            </a>
            .
          </p>
      </div>
    </section>
  );
}
