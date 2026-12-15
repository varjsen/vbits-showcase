function readEnv(name: string): string {
  return process.env[name]?.trim() ?? "";
}

/** Canonical origin for metadata, Open Graph, and the sitemap. */
export const siteUrl = "https://vbits.shop";

export const siteTitle = "vbits — AI solutions";

export const siteDescription =
  "vbits helps teams build, train, and evaluate AI. Synthetic datasets, training and evaluation environments, and custom data work.";

export const siteImageAlt =
  "vbits. AI solutions for teams that build, train, and evaluate AI. Datasets, environments, and custom data work.";

/** Formspree-compatible URL. Empty until NEXT_PUBLIC_FORM_ENDPOINT is set. */
export const formEndpoint = readEnv("NEXT_PUBLIC_FORM_ENDPOINT");

/**
 * Footer and privacy-policy address.
 * Defaults to info@vbits.shop. Set NEXT_PUBLIC_CONTACT_EMAIL to override it.
 */
const configuredContactEmail = readEnv("NEXT_PUBLIC_CONTACT_EMAIL");
export const contactEmail = configuredContactEmail || "info@vbits.shop";

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
