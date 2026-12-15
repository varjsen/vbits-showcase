/** Primary nav. Short on purpose: the company, not one product. */
export const primaryNav = [
  { href: "/#products", label: "Products" },
  { href: "/#process", label: "Process" },
  { href: "/#request", label: "Request" },
] as const;

/** Footer links. In-page anchors use /# so they work from any route. */
export const footerNav = [
  { href: "/#products", label: "Products" },
  { href: "/#datasets", label: "Datasets" },
  { href: "/#environments", label: "Environments" },
  { href: "/#company-in-a-box", label: "Company in a box" },
  { href: "/#custom", label: "Custom" },
  { href: "/#process", label: "Process" },
  { href: "/#request", label: "Request" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
