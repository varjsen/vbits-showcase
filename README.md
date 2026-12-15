# vbits

vbits sells synthetic datasets and public-record datasets. The shop is [https://vbits.shop](https://vbits.shop). Listed datasets are sold on [Datarade](https://datarade.ai/data-providers/vbits/profile). This repository is the public website and one free sample. It does not include the data generator.

## Products

Synthetic datasets, built to order and labeled as synthetic:

- US bank and card transactions, and a separate set with fraud and AML labels
- Healthcare records: synthetic patients, encounters, ICD-10-CM diagnoses, and claims
- Company in a box: a synthetic company with ledgers (general ledger, invoices, payroll, and a bank feed) for training and evaluating agents
- Historical factual text: dated, sourced summaries drawn from public-domain and open-licensed material
- AI training text on the site: customer support dialogues, and instruction and evaluation sets

Public-record data, labeled as public record rather than synthetic:

- Company firmographics for the US, UK, Canada, and Australia, compiled from official registers (legal name, registry ids, address, status, and industry codes where the register publishes them). This is not a contact list.
- DOT asphalt contract records. A free Idaho sample is included here.

This site has no checkout. Full datasets are sold via [vbits.shop](https://vbits.shop) and Datarade.

## Free sample

One sample file ships with this repo. It is a public-record extract of Idaho Transportation Department asphalt lettings from January 2025 through September 2026, plus asphalt binder price indexes published by the Idaho, Washington, and Oregon departments of transportation. It is real public-record data, not synthetic. Washington, Oregon, Montana, and Nevada lettings are not in the file.

The zip includes the tables, schema notes, source links, QA notes, and limitations.

- Linked from the site: [`public/samples/vbits_western_asphalt_sample_ITD_2025-2026.zip`](public/samples/vbits_western_asphalt_sample_ITD_2025-2026.zip)
- Same file: [`samples/vbits_western_asphalt_sample_ITD_2025-2026.zip`](samples/vbits_western_asphalt_sample_ITD_2025-2026.zip)

The sample is free to evaluate. It is not covered by the MIT license below. Full datasets are sold via [vbits.shop](https://vbits.shop) and Datarade.

Company in a box has a 10-task sample available on request from the site. That sample is not a file in this repo. Bank, healthcare, historical text, and firmographics samples are not in this repo either.

## Run the site locally

Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
```

`npm run build` writes a static export to `out/`.

The request form sends JSON to `NEXT_PUBLIC_FORM_ENDPOINT` when that value is an http or https URL. Leave it unset and the form stays on the page and does not send. The footer and privacy page use `info@vbits.shop` unless `NEXT_PUBLIC_CONTACT_EMAIL` is set to another address. Put either value in `.env.local`, then restart `npm run dev`. Do not commit that file.

## License

The website code is [MIT](LICENSE).

The sample data is free to evaluate. Full datasets are sold via [vbits.shop](https://vbits.shop) and Datarade.
