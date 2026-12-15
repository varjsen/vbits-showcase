/**
 * Launch catalog for synthetic datasets. Product lines, environments, and
 * custom work live in `data/products.ts`.
 *
 * To add a dataset, copy an entry, give it a unique kebab-case slug, and
 * leave `dataradeUrl` as "" until the Datarade listing is published.
 * An empty URL disables the buy button. A live URL must be https.
 */

export const formats = ["CSV", "JSONL", "Parquet"] as const;

export type DatasetFormat = (typeof formats)[number];

export type VisualId = "text" | "ledger" | "flow";

export type ColumnPreview = {
  name: string;
  type: string;
  description: string;
};

export type Category = {
  id: string;
  index: string;
  name: string;
  description: string;
  visual: VisualId;
  /** Featured categories lead the catalog. Others are a short secondary mention. */
  featured: boolean;
};

export type Dataset = {
  slug: string;
  name: string;
  categoryId: string;
  summary: string;
  description: string;
  columns: ColumnPreview[];
  formats: DatasetFormat[];
  /** Launch specification for this set. Not a measured customer statistic. */
  rowCount: number;
  rowUnit: string;
  /**
   * Public Datarade listing URL.
   * Leave "" until the listing exists. Empty disables the buy button.
   */
  dataradeUrl: string;
  /** What this set is for. Product scope, not customer claims. */
  useCases: string[];
  /** Dataset-specific synthetic-data statement shown on the detail page. */
  note: string;
};

export const categories: Category[] = [
  {
    id: "bank",
    index: "01",
    name: "Bank transactions",
    description:
      "Synthetic retail customers, deposit and card accounts, and the payments those accounts make.",
    visual: "ledger",
    featured: true,
  },
  {
    id: "fraud",
    index: "02",
    name: "Fraud",
    description:
      "Fraud and AML labels written by the same bank simulation, for model training and testing.",
    visual: "ledger",
    featured: true,
  },
  {
    id: "healthcare",
    index: "03",
    name: "Healthcare",
    description:
      "Synthetic patients, encounters, and ICD-10-CM diagnoses. Procedure codes are coming later. No real patients.",
    visual: "flow",
    featured: true,
  },
  {
    id: "ai-text",
    index: "04",
    name: "AI training text",
    description:
      "Dialogue and instruction text. Available on request. Not part of the featured catalog.",
    visual: "text",
    featured: false,
  },
];

export const syntheticCommitments = [
  "Every dataset is 100% synthetic. It is not copied from real customers, cardholders, or patients.",
  "Each product is labeled as synthetic in the title, the description, and the file metadata.",
  "Delivery includes a generation note: the methods and algorithms used, the schema, and known limitations.",
] as const;

export const dataradePolicyUrl =
  "https://datarade.ai/company/publishing-policies";

export const dataradeProfileUrl = "https://datarade.ai/data-providers/vbits/profile";

export const datasets: Dataset[] = [
  {
    slug: "customer-support-dialogues",
    name: "Customer support dialogues",
    categoryId: "ai-text",
    summary:
      "Multi-turn customer and agent chats for training and evaluating support models.",
    description:
      "Synthetic support conversations with an intent and a resolution on each dialogue. Built for dialogue models that need turns, roles, and an outcome. The text is written for this dataset. It is not copied from real support tickets.",
    columns: [
      {
        name: "conversation_id",
        type: "string",
        description: "Identifier for one dialogue.",
      },
      {
        name: "turn_index",
        type: "integer",
        description: "Position of the turn inside the dialogue, starting at 0.",
      },
      {
        name: "role",
        type: "string",
        description: "Speaker. Either customer or agent.",
      },
      {
        name: "text",
        type: "string",
        description: "The message for this turn.",
      },
      {
        name: "intent",
        type: "string",
        description: "What the customer is trying to do.",
      },
      {
        name: "resolved",
        type: "boolean",
        description: "Whether the dialogue ends resolved.",
      },
      {
        name: "language",
        type: "string",
        description: "Language tag for the dialogue.",
      },
    ],
    formats: ["JSONL", "CSV", "Parquet"],
    rowCount: 1_200_000,
    rowUnit: "turns",
    dataradeUrl: "",
    useCases: [
      "Train a customer-support dialogue model",
      "Evaluate intent and resolution quality",
    ],
    note: "Multi-turn chats written as synthetic support conversations. Not copied from real tickets.",
  },
  {
    slug: "instruction-evaluation-sets",
    name: "Instruction and evaluation sets",
    categoryId: "ai-text",
    summary:
      "Instruction, input, and output examples with rubrics, split for training and evaluation.",
    description:
      "Synthetic instruction-following examples. Each row has an instruction, optional input, a target output, and a short rubric. A split column separates training, validation, and test rows.",
    columns: [
      {
        name: "example_id",
        type: "string",
        description: "Identifier for one example.",
      },
      {
        name: "split",
        type: "string",
        description: "train, validation, or test.",
      },
      {
        name: "instruction",
        type: "string",
        description: "The task the model is asked to do.",
      },
      {
        name: "input",
        type: "string",
        description: "Optional context for the instruction. May be empty.",
      },
      {
        name: "output",
        type: "string",
        description: "Target response.",
      },
      {
        name: "rubric",
        type: "string",
        description: "What a correct response has to satisfy.",
      },
      {
        name: "difficulty",
        type: "string",
        description: "Coarse difficulty tag.",
      },
    ],
    formats: ["JSONL", "CSV", "Parquet"],
    rowCount: 300_000,
    rowUnit: "examples",
    dataradeUrl: "",
    useCases: [
      "Supervised fine-tuning of an instruction model",
      "Held-out evaluation with a written rubric",
    ],
    note: "Instruction, context, and response triples, plus a rubric. Splits are included for training and for tests.",
  },
  {
    slug: "bank-card-transactions",
    name: "Bank and card transactions",
    categoryId: "bank",
    summary:
      "Synthetic retail bank and card activity: customers, accounts, cards, merchants, and payments.",
    description:
      "An agent-based simulation of US retail banking. Customers have a segment, an income schedule, and a home metro. Accounts are checking, savings, or credit card. Cards are an opaque token plus a random last four digits. No card numbers are generated. Payments run on card-present, card-not-present, ATM, ACH, wire, peer-to-peer, internal transfer, and cash deposit. Merchants carry an ISO 18245 category code. Approved amounts reconcile to each account's opening and closing balance. The standard specification is 10,000 customers over 180 days, with fraud and AML switched off, so the bundle has no label or scenario tables. Other sizes are built to order. The fraud scenarios set is the labeled run of the same simulation.",
    columns: [
      {
        name: "txn_id",
        type: "string",
        description: "Identifier for one transaction leg.",
      },
      {
        name: "ts_utc",
        type: "timestamp",
        description: "When the transaction occurred, in UTC.",
      },
      {
        name: "account_id",
        type: "string",
        description: "Synthetic account. Not a real account.",
      },
      {
        name: "rail",
        type: "string",
        description:
          "Payment rail, such as card-present, card-not-present, ACH, wire, or ATM.",
      },
      {
        name: "direction",
        type: "string",
        description: "Debit or credit on the account.",
      },
      {
        name: "amount",
        type: "decimal",
        description: "Positive amount in the account currency.",
      },
      {
        name: "currency",
        type: "string",
        description: "ISO currency code. USD in the current generator.",
      },
      {
        name: "auth_result",
        type: "string",
        description: "Approved or declined. Declines are rows, not dropped.",
      },
    ],
    formats: ["CSV", "Parquet", "JSONL"],
    rowCount: 10_000,
    rowUnit: "customers",
    dataradeUrl:
      "https://datarade.ai/data-products/synthetic-us-bank-card-transaction-data-3-09m-transaction-vbits",
    useCases: [
      "Test ledger, payments, and account software",
      "Build features on synthetic card and bank activity",
    ],
    note: "Synthetic customers, accounts, and payments. No real cardholder data and no real card numbers.",
  },
  {
    slug: "fraud-scenarios",
    name: "Fraud scenarios",
    categoryId: "fraud",
    summary:
      "Labeled bank and card transactions, including a flat view for training fraud and AML models.",
    description:
      "Ground truth from the bank simulation, plus a flat labeled view: one row per transaction joined to customer, account, card, and merchant fields. Each row has is_fraud, is_aml, a readable label (legitimate, fraud, or aml), typology, difficulty, and scenario_id. Fraud types are card testing, card-not-present fraud, account takeover, and authorised push-payment scam. AML typologies are structuring, mule networks, and rapid pass-through. Difficulty is easy, medium, or hard. Normalized tables (customers, accounts, transactions, labels, scenarios) ship alongside the flat view. Fake names, emails, phones, and street addresses are omitted unless requested. A holdout window separates earlier activity from a later test period. No real cardholder data is used.",
    columns: [
      {
        name: "txn_id",
        type: "string",
        description: "Transaction this label belongs to.",
      },
      {
        name: "is_fraud",
        type: "boolean",
        description: "Whether the transaction is part of a fraud scenario.",
      },
      {
        name: "fraud_type",
        type: "string",
        description:
          "card_testing, cnp_fraud, account_takeover, or app_scam. Empty when is_fraud is false.",
      },
      {
        name: "is_aml",
        type: "boolean",
        description: "Whether the transaction is part of an AML scenario.",
      },
      {
        name: "aml_typology",
        type: "string",
        description:
          "structuring, mule_network, or rapid_pass_through. Empty when is_aml is false.",
      },
      {
        name: "difficulty",
        type: "string",
        description: "easy, medium, or hard.",
      },
      {
        name: "scenario_id",
        type: "string",
        description: "The injected scenario, when this row is part of one.",
      },
    ],
    formats: ["CSV", "Parquet", "JSONL"],
    rowCount: 10_000,
    rowUnit: "customer sample",
    dataradeUrl:
      "https://datarade.ai/data-products/synthetic-fraud-aml-training-data-ground-truth-labels-7-vbits",
    useCases: [
      "Train a fraud classifier on labeled transactions",
      "Test a model on the holdout window",
    ],
    note: "Fraud and AML labels generated with the bank simulation. Not copied from real fraud cases.",
  },
  {
    slug: "healthcare-records",
    name: "Healthcare records",
    categoryId: "healthcare",
    summary:
      "Synthetic patients, encounters, ICD-10-CM diagnoses, and claims. Procedure codes are coming later.",
    description:
      "Patients have age and sex. Encounters are outpatient, telehealth, emergency, or inpatient, with a length of stay on inpatient visits. Diagnoses use ICD-10-CM codes from the generator's catalog. Procedure codes are coming later. Each encounter has one modeled claim: a single allowed amount for the visit, not a sum of procedure lines, with billed, allowed, and paid amounts and a status of paid, pending, denied, or patient balance. Facilities, providers, and payer types are synthetic. The published example is 80 patients and 200 encounters. The reference build is 2,500 patients and 10,000 encounters. The volume is part of the request. No real medical record is used.",
    columns: [
      {
        name: "patient_id",
        type: "string",
        description: "Synthetic patient identifier. Not a real person.",
      },
      {
        name: "encounter_id",
        type: "string",
        description: "One visit, admission, or telehealth contact.",
      },
      {
        name: "encounter_type",
        type: "string",
        description: "outpatient, telehealth, emergency, or inpatient.",
      },
      {
        name: "encounter_date",
        type: "date",
        description: "Service date.",
      },
      {
        name: "primary_icd10",
        type: "string",
        description: "Primary ICD-10-CM diagnosis code. Procedure codes are coming later.",
      },
      {
        name: "primary_icd10_description",
        type: "string",
        description: "Short description of the primary ICD-10-CM code.",
      },
      {
        name: "claim_status",
        type: "string",
        description: "paid, pending, denied, or patient_balance.",
      },
      {
        name: "billed_amount_usd",
        type: "decimal",
        description: "Modeled charge on the claim, in dollars.",
      },
    ],
    formats: ["CSV", "Parquet", "JSONL"],
    rowCount: 200,
    rowUnit: "example encounters",
    dataradeUrl:
      "https://datarade.ai/data-products/synthetic-us-healthcare-records-patients-encounters-icd-1-vbits",
    useCases: [
      "Test software that reads coded clinical records and claims",
      "Develop models on synthetic ICD-10-CM diagnoses and claims",
    ],
    note: "Synthetic patients, encounters, ICD-10-CM diagnoses, and claims. Procedure codes are coming later. No real patients.",
  },
];

const slugs = new Set<string>();

for (const dataset of datasets) {
  if (slugs.has(dataset.slug)) {
    throw new Error(`Duplicate dataset slug: ${dataset.slug}`);
  }
  slugs.add(dataset.slug);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dataset.slug)) {
    throw new Error(`Slug must be lowercase kebab-case: ${dataset.slug}`);
  }

  if (!categories.some((category) => category.id === dataset.categoryId)) {
    throw new Error(`Unknown category on ${dataset.slug}`);
  }

  if (dataset.columns.length === 0) {
    throw new Error(`Add at least one column to ${dataset.slug}`);
  }

  if (dataset.rowCount <= 0 || !Number.isFinite(dataset.rowCount)) {
    throw new Error(`Row count must be a positive number on ${dataset.slug}`);
  }

  if (dataset.formats.length === 0) {
    throw new Error(`Add at least one format to ${dataset.slug}`);
  }

  if (dataset.dataradeUrl !== "" && !dataset.dataradeUrl.startsWith("https://")) {
    throw new Error(
      `dataradeUrl on ${dataset.slug} must be an https URL or an empty string`,
    );
  }
}

export function getDataset(slug: string): Dataset | undefined {
  return datasets.find((dataset) => dataset.slug === slug);
}

export function getCategory(categoryId: string): Category | undefined {
  return categories.find((category) => category.id === categoryId);
}

export function datasetsIn(categoryId: string): Dataset[] {
  return datasets.filter((dataset) => dataset.categoryId === categoryId);
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
