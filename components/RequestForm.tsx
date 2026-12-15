"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { formats } from "@/data/datasets";
import { isHttpUrl } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured" | "invalid";

type RequestFormProps = {
  endpoint: string;
  dataTypes: string[];
};

export function RequestForm({ endpoint, dataTypes }: RequestFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const configured = endpoint.length > 0;
  const endpointOk = configured && isHttpUrl(endpoint);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!configured) {
      setStatus("unconfigured");
      return;
    }

    if (!endpointOk) {
      setStatus("invalid");
      return;
    }

    const data = new FormData(form);
    const payload = {
      company: String(data.get("company") ?? ""),
      email: String(data.get("email") ?? ""),
      data_type: String(data.get("data_type") ?? ""),
      fields_needed: String(data.get("fields_needed") ?? ""),
      volume: String(data.get("volume") ?? ""),
      format: String(data.get("format") ?? ""),
      use_case: String(data.get("use_case") ?? ""),
      _subject: "vbits dataset request",
    };

    setStatus("sending");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="request"
      aria-labelledby="request-heading"
      className="scroll-mt-24 border-t border-white/15 px-5 py-24 md:px-10 md:py-36 lg:px-16"
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading
              id="request-heading"
              index="03"
              kicker="Custom"
              title="Request"
            >
              A dataset, an environment, or custom data work. There is no
              checkout on this site. Listed datasets are sold on Datarade.
              Environments and custom work are sent on request.
            </SectionHeading>
            <p className="mt-8 max-w-sm text-sm font-light leading-relaxed text-white/75">
              Do not include real personal data in this request.
            </p>
        </div>

        <div className="lg:col-span-7">
            {!configured ? (
              <div className="notice mb-10" role="note">
                <span className="notice-label">Placeholder</span>
                This form is not connected. Set{" "}
                <span className="font-mono text-[13px] text-white">
                  NEXT_PUBLIC_FORM_ENDPOINT
                </span>{" "}
                to a Formspree-compatible URL and rebuild. Nothing is sent
                until then.
              </div>
            ) : null}

            {configured && !endpointOk ? (
              <div className="notice mb-10" role="note">
                <span className="notice-label">Placeholder</span>
                The form endpoint is set, but it is not an http(s) URL. Nothing
                will be sent.
              </div>
            ) : null}

            <form className="grid gap-8 sm:grid-cols-2" onSubmit={onSubmit}>
              <label className="block">
                <span className="lbl">
                  Company <span aria-hidden="true">*</span>
                </span>
                <input
                  className="field"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required
                />
              </label>

              <label className="block">
                <span className="lbl">
                  Email <span aria-hidden="true">*</span>
                </span>
                <input
                  className="field"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="block">
                <span className="lbl">
                  Product <span aria-hidden="true">*</span>
                </span>
                <select className="field" name="data_type" required defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  {dataTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="lbl">
                  Format <span aria-hidden="true">*</span>
                </span>
                <select className="field" name="format" required defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  {formats.map((format) => (
                    <option key={format} value={format}>
                      {format}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </label>

              <label className="block sm:col-span-2">
                <span className="lbl">
                  Volume <span aria-hidden="true">*</span>
                </span>
                <input
                  className="field"
                  name="volume"
                  type="text"
                  required
                  placeholder="Rows, months, or tasks"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="lbl">
                  Fields needed <span aria-hidden="true">*</span>
                </span>
                <textarea
                  className="field min-h-28 resize-y"
                  name="fields_needed"
                  required
                  placeholder="Columns, tasks, labels, or the records you need"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="lbl">
                  Use case <span aria-hidden="true">*</span>
                </span>
                <textarea
                  className="field min-h-28 resize-y"
                  name="use_case"
                  required
                  placeholder="What the model or the test will do with the data"
                />
              </label>

              <div className="sm:col-span-2">
                <p className="mb-6 max-w-md text-sm font-light leading-relaxed text-white/75">
                  By submitting, you agree to our{" "}
                  <Link href="/privacy" className="draw-link text-white">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <button
                  type="submit"
                  className="btn btn-solid w-full sm:w-auto"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending" : "Send request"}
                </button>
                <div className="mt-6" aria-live="polite">
                  {status === "unconfigured" ? (
                    <p className="text-sm font-light text-white/75">
                      Nothing was sent. The form endpoint is still a placeholder.
                    </p>
                  ) : null}
                  {status === "invalid" ? (
                    <p className="text-sm font-light text-white/75">
                      Nothing was sent. The endpoint is not an http(s) URL.
                    </p>
                  ) : null}
                  {status === "sent" ? (
                    <p className="notice">
                      <span className="notice-label">Sent</span>
                      The request reached the form endpoint. A reply depends on
                      whoever monitors that inbox.
                    </p>
                  ) : null}
                  {status === "error" ? (
                    <p className="notice">
                      <span className="notice-label">Not sent</span>
                      The form endpoint did not accept the request. This site
                      did not store it.
                    </p>
                  ) : null}
                </div>
              </div>
            </form>
        </div>
      </div>
    </section>
  );
}
