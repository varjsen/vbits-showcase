import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail, siteImageAlt, siteUrl } from "@/lib/site";

const description =
  "How vbits handles information submitted on vbits.shop. Synthetic datasets contain no real personal data.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    url: `${siteUrl}/privacy`,
    title: "Privacy Policy — vbits",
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
    title: "Privacy Policy — vbits",
    description,
    images: ["/opengraph-image"],
  },
};

const formFields = [
  "Company",
  "Email",
  "Product",
  "Fields needed",
  "Volume",
  "Format",
  "Use case",
];

const rights = [
  "Know whether we have personal information about you, and what it is.",
  "Receive a copy of that information.",
  "Ask us to correct information that is wrong.",
  "Ask us to delete it.",
  "Opt out of the sale of personal information, and of sharing it for cross-context advertising. We do not sell personal information, and we do not share it for advertising.",
  "Not be denied service, charged a different price, or treated worse because you made one of these requests.",
];

export default function PrivacyPage() {
  return (
    <article className="px-5 pb-24 pt-28 md:px-10 md:pb-36 md:pt-36 lg:px-16">
      <p className="lbl">vbits.shop</p>
      <h1
        id="privacy-heading"
        className="mt-6 max-w-4xl text-balance text-[clamp(3rem,8vw,6.25rem)] font-medium uppercase leading-[0.9] tracking-[0.08em]"
      >
        Privacy policy
      </h1>
      <p
        id="privacy-effective"
        className="mt-8 text-sm font-medium tracking-[0.04em] text-white/80"
      >
        Effective date: October 8, 2026
      </p>
      <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-white/80">
        This page describes what vbits collects on{" "}
        <a href={siteUrl} className="draw-link text-white">
          vbits.shop
        </a>
        , why, and who else sees it. vbits builds synthetic datasets, training
        and evaluation environments, and custom data work. Listed datasets are
        sold on Datarade. This site has no accounts, no cookies, and no
        checkout. The license for a purchased synthetic dataset is the{" "}
        <Link href="/terms" className="draw-link text-white">
          Terms of Use
        </Link>
        .
      </p>

      <div className="mt-16 max-w-3xl divide-y divide-white/15 border-y border-white/15">
        <section className="py-10" aria-labelledby="synthetic">
          <h2
            id="synthetic"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Synthetic datasets
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              vbits datasets are 100% synthetic. They are generated for a
              specification. They are not copied from real customers, patients,
              or accounts.
            </p>
            <p>
              A dataset from vbits does not contain a real person&apos;s name,
              contact details, account history, or medical record. It does not
              identify a real individual.
            </p>
            <p>
              Please do not put real personal data in a dataset request. The
              form is for describing the synthetic set you want.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="collect">
          <h2
            id="collect"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            What we collect
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              The only information you give this site is what you type into the
              request form:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              {formFields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
            <p>
              The form sends those fields as JSON to a form service we
              configure. Nothing else on the site asks for your name, email, or
              payment details.
            </p>
            <p>
              Vercel hosts the site. Like most hosts, Vercel keeps standard
              server logs. Those logs can include your IP address, the page you
              requested, the date and time, and your browser type. vbits does
              not add its own analytics on top of that. We do not use the logs
              to identify you or to answer a dataset request.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="why">
          <h2
            id="why"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Why we collect it
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            We use the form fields to read your request and reply about it. We
            do not use them to advertise to you, to score
            you, or for any purpose other than that request. Vercel uses server
            logs to run and protect the hosting.
          </p>
        </section>

        <section className="py-10" aria-labelledby="parties">
          <h2
            id="parties"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Who else handles it
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              <span className="text-white">Vercel</span> hosts vbits.shop and
              receives the server logs described above. Their policy is the{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                className="draw-link text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vercel Privacy Policy
              </a>
              .
            </p>
            <p>
              <span className="text-white">The form endpoint provider</span>{" "}
              receives the JSON from the request form so we can read it. Which
              company that is depends on the endpoint configured for this site.
              That provider stores the submission under its own policy. We do
              not run a database of our own for these requests.
            </p>
            <p>
              <span className="text-white">Datarade</span> is where a dataset
              is sold. If you buy one, that purchase is on Datarade, and{" "}
              <a
                href="https://datarade.ai/company/privacy-policy"
                className="draw-link text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datarade&apos;s privacy policy
              </a>{" "}
              governs it. This site does not take payment and does not receive
              your card number or your Datarade account.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="retention">
          <h2
            id="retention"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            How long we keep it
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              We keep a request so we can answer it and handle follow-up about
              that dataset. This site does not set an automatic deletion date.
              When the conversation is finished, or when you ask us to delete
              the request, we delete what we still hold and we ask the form
              provider to delete its copy.
            </p>
            <p>
              Server logs stay with Vercel. Vercel decides how long those logs
              are kept. We do not set that schedule, and we do not keep a
              separate copy.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="sale">
          <h2
            id="sale"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            We do not sell personal information
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            We do not sell personal information. We do not share it for
            advertising, and we do not trade it for money or other value. The
            only sharing is the hosting and form delivery described above, so
            the site can run and so we can read a request you chose to send.
          </p>
        </section>

        <section className="py-10" aria-labelledby="rights">
          <h2
            id="rights"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Your rights
          </h2>
          <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-white/75">
            <p>
              You can ask for access to the personal information we have from
              your request, or ask us to delete it, by emailing{" "}
              <a href={`mailto:${contactEmail}`} className="draw-link text-white">
                {contactEmail}
              </a>
              . Write from the address you used on the form, say which request
              you mean, and say whether you want a copy or deletion.
            </p>
            <p>
              Privacy laws such as the EU General Data Protection Regulation
              and the California Consumer Privacy Act give people rights of
              this kind. Where a law like that applies to you, you can ask us
              to:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              {rights.map((right) => (
                <li key={right}>{right}</li>
              ))}
            </ul>
            <p>
              Email the same address to make any of those requests. We will
              reply by email. We do not charge a fee for asking. This section
              describes those rights in plain language. It is not a statement
              that a particular law applies to every visitor, and vbits does
              not claim a certification under those laws.
            </p>
          </div>
        </section>

        <section className="py-10" aria-labelledby="children">
          <h2
            id="children"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Children
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            This site is not for children, and we do not knowingly collect
            personal information from anyone under 16. If you believe a child
            sent a request, email{" "}
            <a href={`mailto:${contactEmail}`} className="draw-link text-white">
              {contactEmail}
            </a>{" "}
            and we will delete it.
          </p>
        </section>

        <section className="py-10" aria-labelledby="changes">
          <h2
            id="changes"
            className="text-xl font-medium uppercase tracking-[0.14em] md:text-2xl"
          >
            Changes
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-white/75">
            If this policy changes, we will update this page and replace the
            effective date at the top. The version on this page is the current
            one. We do not send a separate notice of a change.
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
            Privacy questions, access requests, and deletion requests go to{" "}
            <a href={`mailto:${contactEmail}`} className="draw-link text-white">
              {contactEmail}
            </a>
            . You can also return to the{" "}
            <Link href="/#request" className="draw-link text-white">
              request form
            </Link>{" "}
            or the{" "}
            <Link href="/" className="draw-link text-white">
              home page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
