import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { company, nav, services } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Logo theme="dark" />
          <p className="mt-5 font-display text-lg font-semibold tracking-tight text-white">
            {company.tagline}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
            {company.shortDescription}
          </p>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Company</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/75 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a
                href={`mailto:${company.email}`}
                className="flex items-start gap-2.5 break-all text-white/75 transition-colors hover:text-white"
              >
                <Mail size={16} className="mt-0.5 shrink-0 text-brand" />
                {company.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-white/75">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
              {company.location} · Working with clients worldwide
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-brand"
          >
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Notice
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
