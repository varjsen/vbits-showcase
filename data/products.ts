/**
 * Homepage product lines. The site renders this list.
 *
 * To add a line, copy an entry. `href` must be `#` plus `id`, and `index`
 * must be 01, 02, 03 in list order. `datasets` and `environments` have
 * their own sections. Any other id renders `offerings`.
 *
 * A new training environment is another object in `environmentProducts`.
 * Company in a box is one product in that list, not the whole site.
 * Add a `requestTypes` entry when the form should offer the new work.
 */

import type { VisualId } from "@/data/datasets";

export type ProductLink = {
  href: string;
  label: string;
};

export type ProductLine = {
  id: string;
  index: string;
  name: string;
  /** Short text on the overview card. */
  summary: string;
  /** Section intro. Falls back to `summary`. */
  intro?: string;
  href: `#${string}`;
  visual: VisualId;
  /** Extra in-page links under the card summary. */
  links?: readonly ProductLink[];
  offerings?: readonly LineOffering[];
};

export type LineOffering = {
  id: string;
  name: string;
  summary: string;
  points: readonly string[];
  note?: string;
  /** Site path or https URL. Leave unset when there is nothing to open. */
  href?: string;
  hrefLabel?: string;
};

export type EnvironmentProduct = {
  id: string;
  name: string;
  summary: string;
  version: string;
  includes: readonly string[];
  exports: readonly string[];
  useCases: readonly string[];
  buyers: string;
  sample: string;
  sampleCta: string;
  sampleHref: string;
};

export const productLines: readonly ProductLine[] = [
  {
    id: "datasets",
    index: "01",
    name: "Synthetic datasets",
    summary:
      "Bank and card transactions, fraud and AML labels, and healthcare encounters and claims. Diagnoses use ICD-10-CM. Procedure codes are coming later.",
    intro:
      "Bank and card transactions, fraud and AML labels, and healthcare encounters and claims. Diagnoses use ICD-10-CM. Procedure codes are coming later. Listed sizes are a launch specification, not a count of rows sold. These sets are sold on Datarade. This site does not take payment.",
    href: "#datasets",
    visual: "ledger",
  },
  {
    id: "environments",
    index: "02",
    name: "Training and evaluation",
    summary:
      "Environments and graded task sets for training and evaluating AI agents. Company in a box is the current environment: a synthetic company with a month-end close.",
    href: "#environments",
    visual: "flow",
    links: [{ href: "#company-in-a-box", label: "Company in a box" }],
  },
  {
    id: "custom",
    index: "03",
    name: "Custom solutions",
    summary:
      "Custom data and AI work, scoped to a request. Public-record data feeds are part of this work. DOT asphalt bid data is one example.",
    intro:
      "Custom data and AI work, scoped to a request. Public-record data feeds are compiled from published sources and labeled as public records.",
    href: "#custom",
    visual: "text",
    offerings: [
      {
        id: "dot-asphalt-bids",
        name: "DOT asphalt bid data",
        summary:
          "State transportation department asphalt contract records: lettings, bids, asphalt line items, and binder price indexes. The sample was compiled from public bid documents. Rows link back to the source document.",
        points: [
          "The file on this site is a sample of Idaho Transportation Department lettings from January 2025 through September 2026.",
          "That sample also includes asphalt binder price indexes published by the Idaho, Washington, and Oregon departments of transportation.",
          "Lettings from Washington, Oregon, Montana, and Nevada are not in the sample. A wider feed can be requested.",
          "The zip includes the schema, the source links, the QA notes, and the limitations.",
        ],
        note: "This sample is real public-record data. It is not synthetic.",
        href: "/samples/vbits_western_asphalt_sample_ITD_2025-2026.zip",
        hrefLabel: "Download the sample",
      },
    ],
  },
];

export const environmentProducts: readonly EnvironmentProduct[] = [
  {
    id: "company-in-a-box",
    name: "Company in a box",
    summary:
      "A fully synthetic, internally consistent company for training and evaluating AI agents.",
    version:
      "v1 is a US outpatient clinic back office, with a professional-services preset.",
    includes: [
      "24 months of general ledger, AR/AP and invoices, payroll, CRM, ops tables, and a bank feed.",
      "Monthly trial balance, P&L, and balance sheet, with a month-end close.",
      "Every subledger ties to the GL. Reconciliation checks: 160/160 pass, with planted close issues.",
      "About 50 graded tasks in v1, with deterministic graders.",
      "Packaged for RL and agent-environment platforms in Harbor format.",
    ],
    exports: ["SQLite", "Postgres"],
    useCases: [
      "Train and evaluate AI agents",
      "Build agent and RL environments",
      "Sandbox accounting and ERP software",
    ],
    buyers:
      "For AI labs, agent and RL environment builders, eval teams, and accounting and ERP software teams.",
    sample: "A 10-task sample is available on request.",
    sampleCta: "Request the 10-task sample",
    sampleHref: "#request",
  },
];

/** Options for the request form. Sent as `data_type`. The label on the form is Product. */
export const requestTypes = [
  "Synthetic datasets",
  "Bank and card transactions",
  "Fraud scenarios",
  "Healthcare records",
  "Training and evaluation",
  "Company in a box",
  "Custom solutions",
  "Public-record data feed",
  "AI training text",
  "Other",
] as const;

const lineIds = new Set<string>();

productLines.forEach((line, index) => {
  const expected = String(index + 1).padStart(2, "0");
  if (line.index !== expected) {
    throw new Error(`Product line ${line.id} should use index ${expected}`);
  }
  if (lineIds.has(line.id)) {
    throw new Error(`Duplicate product line: ${line.id}`);
  }
  lineIds.add(line.id);
  if (line.href !== `#${line.id}`) {
    throw new Error(`Product line ${line.id} href must be #${line.id}`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(line.id)) {
    throw new Error(`Product line id must be lowercase kebab-case: ${line.id}`);
  }

  const offeringIds = new Set<string>();
  for (const offering of line.offerings ?? []) {
    if (offeringIds.has(offering.id)) {
      throw new Error(`Duplicate offering on ${line.id}: ${offering.id}`);
    }
    offeringIds.add(offering.id);
    if (offering.href && !offering.hrefLabel) {
      throw new Error(`Add hrefLabel for ${offering.id}`);
    }
    if (
      offering.href &&
      !offering.href.startsWith("/") &&
      !offering.href.startsWith("https://")
    ) {
      throw new Error(`Offering href on ${offering.id} must be a site path or https URL`);
    }
  }

  for (const link of line.links ?? []) {
    if (!link.href.startsWith("#") && !link.href.startsWith("/")) {
      throw new Error(`Product link on ${line.id} must be an anchor or a site path`);
    }
  }
});

const environmentIds = new Set<string>();

for (const product of environmentProducts) {
  if (environmentIds.has(product.id)) {
    throw new Error(`Duplicate environment: ${product.id}`);
  }
  environmentIds.add(product.id);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.id)) {
    throw new Error(`Environment id must be lowercase kebab-case: ${product.id}`);
  }
  if (
    !product.sampleHref.startsWith("#") &&
    !product.sampleHref.startsWith("/") &&
    !product.sampleHref.startsWith("https://")
  ) {
    throw new Error(`Sample link on ${product.id} is not a safe href`);
  }
}
