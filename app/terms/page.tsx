import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail, siteImageAlt, siteUrl } from "@/lib/site";

const description =
  "The data license for a vbits dataset you buy. The data is fully synthetic.";

const dataradeTermsUrl = "https://datarade.ai/company/terms-of-service";
const hudDataVendorUrl = "https://datavendor.ai";

export const metadata: Metadata = {
  title: "Terms of Use",
  description,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    url: `${siteUrl}/terms`,
    title: "Terms of Use — vbits",
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use — vbits",
    description,
    images: ["/opengraph-image"],
  },
};

const allowed = [
  "Use the dataset inside your organization.",
  "Train and test machine-learning models on it.",
  "Keep a model you train. That model is yours. This license does not claim it.",
];

const notFor = [
  "Clinical decision-making or diagnosis.",
  "Epidemiological conclusions.",
  "Credit decisions about real people.",
  "Any use against a real individual.",
];

const forbidden = [
  "Try to re-identify a real person, or combine the dataset with other data in order to do that.",
  "Use it to commit fraud.",
  "Use it to discriminate against real people.",
  "Use it to surveil real people.",
  "Use it if you are in a country or region under a comprehensive United States sanctions program, or if United States sanctions prohibit us from dealing with you.",
];

export default function TermsPage() {
  return (
    <article className="px-5 pb-24 pt-28 md:px-10 md:pb-36 md:pt-36 lg:px-16">
      <p className="lbl">vbits.shop</p>
      <h1
        id="terms-heading"
        className="mt-6 max-w-4xl text-balance text-[clamp(3rem,8vw,6.25rem)] font-medium uppercase leading-[0.9] tracking-[0.08em]"
      >
        Terms of use
      </h1>
      <p
        id="terms-updated"
        className="mt-8 text-sm font-medium tracking-[0.04em] text-white/80"
      >
        Last updated: October 8, 2026
      </p>
      <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-white/80">
        This is the license for a synthetic dataset you buy from vbits.
        Company in a box and any other training environment are sent on
        request, with the note for that delivery. A public-record data feed is
        not a synthetic dataset. The note shipped with that feed names its
        sources. Purchases may be made through Datarade or{" "}
        <a
          href={hudDataVendorUrl}
          className="draw-link text-white"
          target="_blank"
          rel="noopener noreferrer"
        >
          HUD DataVendor
        </a>
        , under that marketplace&apos;s own buyer terms and checkout, or by
        direct agreement with vbits. How this site handles a request form is
        described in the{" "}
        <Link href="/privacy" className="draw-link text-white">
          Privacy Policy
        </Link>
        .
      </p>

      <div className="mt-16 max-w-3xl divide-y divide-white/15 border-y border-white/15">
        <section className="py-10" aria-labelledby="license">
          <h2
            id="license"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            The license
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              When you buy a dataset, vbits grants you a non-exclusive license
              to use that dataset. The license is for the copy you purchased.
              It is not a sale of the dataset itself, and it is not exclusive
              to you.
            </p>
            <p>You may:</p>
            <ul className="list-disc space-y-2 pl-5">
              {allowed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-10" aria-labelledby="redistribution">
          <h2
            id="redistribution"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            No resale of the raw data
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            You may not resell the dataset, and you may not redistribute the
            raw data as a standalone product. That includes a file that is
            substantially the dataset you bought. Training a model is not, by
            itself, a resale of the raw data.
          </p>
        </section>

        <section className="py-10" aria-labelledby="synthetic">
          <h2
            id="synthetic"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Synthetic data
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              vbits datasets are 100% synthetic. They are generated. They do
              not contain real persons. They are not copied from real
              customers, patients, or accounts.
            </p>
            <p>
              Any resemblance to a real person, a real business, or a real
              account is coincidental.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="warranty">
          <h2
            id="warranty"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Provided as is
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              The dataset is provided as is. vbits does not warrant that it is
              fit for a particular purpose, complete, or free of errors.
            </p>
            <p>Do not use it for:</p>
            <ul className="list-disc space-y-2 pl-5">
              {notFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-10" aria-labelledby="codes">
          <h2
            id="codes"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Codes
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              Healthcare records at launch use ICD-10-CM diagnosis codes.
              Optional procedure rows use synthetic internal codes. This
              product does not include a licensed clinical procedure
              nomenclature.
            </p>
            <p>
              If you attach your own procedure table, you are responsible for
              any license that table requires.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="forbidden">
          <h2
            id="forbidden"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Forbidden uses
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>You may not:</p>
            <ul className="list-disc space-y-2 pl-5">
              {forbidden.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-10" aria-labelledby="liability">
          <h2
            id="liability"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Limitation of liability
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              To the extent the law allows, vbits is not liable for lost
              profits, indirect damages, or for decisions you make with the
              dataset.
            </p>
            <p>
              If vbits is liable for a claim about a dataset, that liability is
              limited to the amount paid for that dataset.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="purchases">
          <h2
            id="purchases"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Purchases
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            Purchases may be made through Datarade or HUD DataVendor, under
            that marketplace&apos;s own buyer terms and checkout, or by direct
            agreement with vbits. On Datarade, those terms are the{" "}
            <a
              href={dataradeTermsUrl}
              className="draw-link text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Datarade Terms of Service
            </a>
            . This site does not take payment.
          </p>
        </section>

        <section className="py-10" aria-labelledby="law">
          <h2
            id="law"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Governing law
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            These terms are governed by the laws of the State of Indiana, USA.
          </p>
        </section>

        <section className="py-10" aria-labelledby="contact">
          <h2
            id="contact"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Contact
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            Questions about this license go to{" "}
            <a href={`mailto:${contactEmail}`} className="draw-link text-white">
              {contactEmail}
            </a>
            . The{" "}
            <Link href="/privacy" className="draw-link text-white">
              Privacy Policy
            </Link>{" "}
            describes the request form on{" "}
            <a href={siteUrl} className="draw-link text-white">
              vbits.shop
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
