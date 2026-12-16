import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { FooterAccountLink } from "@/components/layout/JoinLink";
import { storeHome } from "@/lib/data/protocols";
import { site } from "@/lib/site";

// Laid out like the NovaEvum footer: brand + contact on the left, link columns on the right.

const phone = { label: "(647) 571-2398", href: "tel:+16475712398" };

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Peptides",
    links: [
      { href: "/peptides", label: "Peptide library" },
      { href: "/stacks", label: "Stacks" },
      { href: "/supplements", label: "Supplements" },
      { href: "/calculator", label: "Dosing calculator" },
    ],
  },
  {
    title: "Aevum",
    links: [
      { href: "/labs", label: "Labs" },
      { href: "/ai", label: "Aevum AI" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Policies",
    links: [
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
];

const socials = [
  {
    href: "https://www.instagram.com/novaevumca/",
    label: "Instagram @novaevumca",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z",
  },
  {
    href: "https://discord.gg/fBZb6C55nm",
    label: "Discord community",
    path: "M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.12l.37-.3a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08.01l.37.3a.08.08 0 0 1 0 .12c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.23 1.99a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42Z",
  },
  {
    href: "https://x.com/Novaevum",
    label: "X @Novaevum",
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.6l5.24 6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3Z",
  },
  {
    href: "https://www.linkedin.com/company/novaevum",
    label: "LinkedIn",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
];

const heading = "mb-4 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white/55";
const link = "block w-fit py-2 text-[0.9375rem] text-white/80 no-underline transition-colors hover:text-white";
const tag = "mr-2 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-emerald-300";

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
          <div>
            <BrandMark inverted className="mb-6" />
            <p className="text-[1.375rem] font-semibold leading-tight">
              Join Aevum. Save 10% at NovaEvum.
            </p>
            <p className="mt-3 max-w-[40ch] text-[0.875rem] leading-relaxed text-white/65">
              Create your free account to keep your protocols, labs and progress in one place, and enjoy
              10% off your first order at NovaEvum, our peptide store.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/account"
                className="inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-ink no-underline transition-colors hover:bg-emerald-100"
              >
                Create free account
              </Link>
              <a
                href={storeHome}
                target="_blank"
                rel="noopener"
                className="text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                Shop NovaEvum ↗
              </a>
            </div>

            <p className="mb-1 mt-10 text-xl font-semibold">Get in touch</p>
            {site.contactEmail && (
              <a href={`mailto:${site.contactEmail}`} className={link}>
                <span className={tag}>Email</span>
                {site.contactEmail}
              </a>
            )}
            <a href={phone.href} className={link}>
              <span className={tag}>Phone</span>
              {phone.label}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-8">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className={heading}>{col.title}</p>
                <ul className="space-y-1">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={link}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  {col.title === "Aevum" && (
                    <li>
                      <FooterAccountLink className={link} />
                    </li>
                  )}
                </ul>
              </nav>
            ))}
            <nav aria-label="NovaEvum">
              <p className={heading}>NovaEvum</p>
              <ul className="space-y-1">
                <li>
                  <a href={storeHome} target="_blank" rel="noopener" className={link}>
                    Shop peptides
                  </a>
                </li>
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener me" className={`${link} flex items-center gap-2`}>
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-current">
                        <path d={s.path} />
                      </svg>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-7 text-center sm:px-8">
          <p className="max-w-2xl text-xs leading-relaxed text-white/55">
            Educational health and research information. Not medical advice. Research compounds are not for
            human use.{" "}
            <Link href="/disclaimer" className="text-white/80 underline underline-offset-2 hover:text-white">
              Full disclaimer
            </Link>
            .
          </p>
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-white/55">
            © {new Date().getFullYear()} Aevum Performance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
