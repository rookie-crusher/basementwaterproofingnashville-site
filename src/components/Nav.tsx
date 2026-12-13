import Link from 'next/link';
import { CallButton, PhoneIcon } from './CallButton';
import { site, telHref } from '@/data/site';

const links = [
  { href: '/services/', label: 'Services' },
  { href: '/areas-we-serve/', label: 'Service Areas' },
  { href: '/blog/', label: 'Guides' },
  { href: '/testimonials/', label: 'Reviews' },
  { href: '/contact/', label: 'Contact' },
];

/**
 * Sticky header. The phone number stays on screen while the page scrolls:
 * in the black call bar and the header button on desktop, in the header
 * button and the fixed bottom bar (StickyCta) on phones.
 */
export function Nav() {
  return (
    <>
      <header className="sticky top-0 z-40 font-display shadow-[0_1px_0_rgb(15_23_42/0.08)]">
        {/* Call bar (tablet and up; phones get the fixed bottom bar instead) */}
        <div className="hidden bg-ink text-white sm:block">
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-2 text-sm font-medium sm:px-6">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 hover:underline"
              data-conversion="call-bar"
              aria-label={`Call ${site.brand} at ${site.phone.display}`}
            >
              <PhoneIcon />
              <span>
                Call us at <span className="font-bold">{site.phone.display}</span>
              </span>
            </a>
            <span aria-hidden="true" className="hidden h-4 w-px bg-white/30 md:block" />
            <span className="hidden text-white/80 md:block">
              Free on-site inspection &middot; 24/7 emergency response
            </span>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5 sm:px-6 sm:py-3">
            <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo-mark.png"
                alt=""
                width={162}
                height={132}
                className="h-10 w-auto sm:h-12"
                fetchPriority="high"
              />
              <span className="block leading-none">
                <span className="block text-[0.9375rem] font-extrabold tracking-tight text-grade-900 min-[420px]:text-base sm:text-lg">
                  Basement Waterproofing
                </span>
                <span className="mt-1 block text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-water-700">
                  Nashville
                </span>
              </span>
            </Link>

            <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3 py-2 text-[0.9375rem] font-medium text-grade-900 transition-colors hover:bg-water-100 hover:text-primary"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center lg:ml-3">
              {/* Phones: short pill that still reads as a call button */}
              <a
                href={telHref}
                className="cta-primary !min-h-[2.75rem] !gap-1.5 !px-4 !text-[0.9375rem] sm:hidden"
                aria-label={`Call ${site.brand} at ${site.phone.display}`}
                data-conversion="call-header"
              >
                <PhoneIcon />
                <span>Call now</span>
              </a>
              <CallButton
                className="!min-h-[2.75rem] !px-5 !text-[0.9375rem] max-sm:hidden"
                label={site.phone.display}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Section links on phones and tablets: scrolls sideways, not sticky */}
      <nav aria-label="Secondary" className="border-b border-limestone-200 bg-limestone-100 lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 py-1.5 sm:px-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 font-display text-sm font-medium text-grade-800 hover:bg-white"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
