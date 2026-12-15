import Link from "next/link";
import { contactEmail, isEmail } from "@/lib/site";
import { dataradePolicyUrl, dataradeProfileUrl } from "@/data/datasets";
import { footerNav } from "@/data/nav";

const links = footerNav;

export function Footer() {
  const year = new Date().getFullYear();
  const emailReady = isEmail(contactEmail);

  return (
    <footer className="border-t border-white/15 px-5 py-16 md:px-10 md:py-24">
      <p className="text-[clamp(3.25rem,12vw,7.5rem)] font-medium uppercase leading-none tracking-[0.12em]">
        vbits
      </p>

      <div className="mt-12 grid gap-12 border-t border-white/15 pt-10 sm:grid-cols-3">
        <div>
          <p className="lbl">Site</p>
          <ul className="mt-5 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="draw-link text-sm uppercase tracking-[0.18em] text-white/80"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="lbl">Sales</p>
          <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-white/75">
            Listed datasets are sold on Datarade. This site does not take
            payment. Environments and custom work are sent on request.
          </p>
          <a
            href={dataradeProfileUrl}
            className="draw-link mt-4 inline-block text-sm text-white/80"
            target="_blank"
            rel="noopener noreferrer"
          >
            vbits on Datarade
          </a>
          <a
            href={dataradePolicyUrl}
            className="draw-link mt-4 block text-sm text-white/80"
            target="_blank"
            rel="noopener noreferrer"
          >
            Datarade publishing policies
          </a>
        </div>

        <div>
          <p className="lbl">Contact</p>
          {emailReady ? (
            <a
              href={`mailto:${contactEmail}`}
              className="draw-link mt-5 inline-block text-sm text-white/85"
            >
              {contactEmail}
            </a>
          ) : (
            <div className="mt-5">
              <p className="notice-label">Placeholder</p>
              <p className="max-w-xs text-sm font-light leading-relaxed text-white/70">
                No contact address is published yet. Set{" "}
                <span className="font-mono text-[13px] text-white/90">
                  NEXT_PUBLIC_CONTACT_EMAIL
                </span>{" "}
                before launch.
              </p>
            </div>
          )}
        </div>
      </div>

      <p className="mt-16 text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
        © {year} vbits
      </p>
    </footer>
  );
}
