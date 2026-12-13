import Link from 'next/link';
import type { Metadata } from 'next';

import { site } from '@/data/site';
import { publishedCities } from '@/data/cities';
import { publishedServices } from '@/data/services';
import { pseoPath } from '@/data/registry';
import { reviews } from '@/data/reviews';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';

import { JsonLd } from '@/components/JsonLd';
import { CallButton } from '@/components/CallButton';
import { LeadFormSlot } from '@/components/LeadFormSlot';
import { TrustBadges, AssociationLogos } from '@/components/TrustBadges';
import { FoundationSection } from '@/components/FoundationSection';
import { Faq } from '@/components/Faq';
import { Reviews } from '@/components/Reviews';
import { WhatToExpect } from '@/components/WhatToExpect';
import { ServiceAreaBand } from '@/components/ServiceAreaBand';
import { SmartImage } from '@/components/SmartImage';
import { QuickLinks } from '@/components/QuickLinks';
import { GuaranteeSeal } from '@/components/GuaranteeSeal';
import { NashvilleNeighborhoods } from '@/components/NashvilleNeighborhoods';
import { Icon } from '@/components/Icons';
import { leadImageFor, pageImages } from '@/data/site-images';
import { allArticles, cardImage } from '@/lib/blog';

export const metadata: Metadata = buildMetadata({
  path: '/',
  title: `Basement Waterproofing Nashville TN | Free Inspection | ${site.phone.display}`,
  description: `Basement waterproofing and leak repair in Nashville, Green Hills, Belle Meade, Donelson, Brentwood and Franklin. Free on-site inspection and written quote. Call ${site.phone.display}.`,
});

const homeFaqs = [
  {
    q: 'Why does my Nashville basement leak during storms but stay dry otherwise?',
    a: 'Middle Tennessee sits on shallow limestone. Rain cannot soak down through it, so it runs sideways along the top of the rock until it hits a foundation wall. That is why water shows up fast during a storm and drains away after, and why grading and downspouts often matter more than a bigger sump pump.',
  },
  {
    q: 'Do you do basement leak repair, or only full waterproofing systems?',
    a: 'Both. Many leaks come from one place: a crack, a pipe penetration, the joint where the wall meets the floor, or a downspout dumping water against the house. If a targeted repair will stop it, that is what we quote. A full drainage system is only recommended when the inspection shows the whole wall is taking water.',
  },
  {
    q: 'Is the inspection free?',
    a: 'Yes. The on-site inspection is free and you get a written quote. We do not price work over the phone, because a storm leak, a high water table and a plumbing leak all look the same once the floor is wet, and each needs a different fix.',
  },
  {
    q: 'Do you work in Green Hills, Belle Meade, Donelson and the other Nashville neighborhoods?',
    a: `Yes. We cover all of Davidson County, including Downtown, Green Hills, Belle Meade, Forest Hills, Oak Hill, Berry Hill and Donelson, plus ${publishedCities
      .filter((c) => c.slug !== 'nashville')
      .map((c) => c.name)
      .join(', ')}. If you are within about ${site.serviceRadiusMiles} miles of Nashville, call ${site.phone.display}.`,
  },
  {
    q: 'Do I need waterproofing or crawl space work?',
    a: 'Many Nashville homes have crawl spaces instead of full basements. A musty smell that gets worse in summer, cupping floors or humidity you cannot control usually point to the crawl space. Standing water against a below-grade wall after rain is a drainage problem. The inspection tells you which one you have.',
  },
];

const heroPoints = [
  'Free on-site inspection',
  'Written quote before any work',
  '24/7 emergency water response',
  '30+ years in Middle Tennessee',
];

const guaranteeCovers = [
  'Interior and exterior drainage systems',
  'Crawl space encapsulation and liners',
  'Foundation dampproofing and waterproofing',
  'Sump pumps, discharge lines and outfalls',
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }])} />
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="on-dark relative isolate overflow-hidden bg-grade-950">
        <SmartImage
          name="work-foundation-excavation"
          alt="Excavator digging alongside a house foundation"
          sizes="100vw"
          priority
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-grade-950/45" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-grade-950 via-grade-950/80 to-grade-950/30"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div className="max-w-xl">
              <div aria-hidden="true" className="h-1 w-20 rounded-full bg-water-500" />
              <h1 className="mt-5 text-[2.25rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">
                Basement Waterproofing in Nashville, TN
              </h1>
              <p className="mt-5 text-lg font-light leading-relaxed text-white/90 sm:text-xl">
                Wet basement, leaking walls or a damp crawl space? We find where the water gets in
                and fix it, with a free inspection and a written quote first.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <CallButton className="!min-h-[3.75rem] !px-8 !text-lg" />
                <a href="#request-inspection" className="cta-secondary !min-h-[3.75rem]">
                  Request a free inspection
                </a>
              </div>

              <ul className="mt-8 grid max-w-md gap-2.5">
                {heroPoints.map((point) => (
                  <li
                    key={point}
                    className="relative flex items-center gap-3 overflow-hidden rounded-xl bg-white/10 py-3 pl-5 pr-4 ring-1 ring-white/15 backdrop-blur-sm"
                  >
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-water-500" />
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-water-500 text-white">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-white">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-water-500 to-water-700 p-[2px] shadow-2xl">
              <LeadFormSlot heading="Get a free inspection" />
            </div>
          </div>
        </div>
      </section>

      <QuickLinks />

      {/* ── INTRO ───────────────────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">Nashville basement waterproofing</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Waterproofing and leak repair for Middle Tennessee homes
            </h2>
            <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-grade-800">
              <p>
                We fix wet basements, leaking foundation walls and damp crawl spaces in Nashville,
                Brentwood, Franklin and Hendersonville. That covers footing drains, sump pumps,
                crack and joint repair, crawl space liners and exterior grading.
              </p>
              <p>
                Most leaks here come from storm water running sideways along shallow limestone, not
                from a rising water table. So we start outside, find the path the water takes, and
                fix that before recommending anything bigger.
              </p>
            </div>
            <div className="mt-7">
              <CallButton />
            </div>
          </div>
          <figure>
            <FoundationSection className="w-full" />
            <figcaption className="mt-3 text-sm leading-relaxed text-grade-600">
              How most Nashville basements take on water: rain soaks the topsoil, hits limestone,
              and runs sideways into the joint between the wall and the footing.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── SERVICES ────────────────────────────────────────────────────── */}
      <section className="bg-limestone-100">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <p className="eyebrow">Our services</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">What we fix</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {publishedServices.map((s) => {
              const lead = leadImageFor(s.slug);
              return (
                <article key={s.slug} className="card flex flex-col">
                  {lead && (
                    <SmartImage
                      name={lead.name}
                      alt={lead.alt}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      aspect="16 / 9"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-extrabold">{s.name}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-grade-800">{s.blurb}</p>
                    <ul className="mt-4 space-y-2">
                      {s.symptoms.slice(0, 3).map((sym) => (
                        <li key={sym} className="flex gap-2.5 text-[0.9375rem] text-grade-800">
                          <Icon name="check" className="mt-1 h-4 w-4 text-water-500" />
                          {sym}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {publishedCities.map((c) => (
                        <Link
                          key={c.slug}
                          href={pseoPath(s, c)}
                          className="rounded-full bg-limestone-100 px-3 py-1 font-display text-sm font-medium text-grade-800 hover:bg-water-100 hover:text-primary"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>

                    <Link href="/services/" className="cta-secondary mt-6 !min-h-[2.75rem]">
                      More about {s.shortName.toLowerCase()}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <NashvilleNeighborhoods />

      {/* ── ESTIMATE BAND ───────────────────────────────────────────────── */}
      <section className="border-y border-limestone-200 bg-limestone-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Free, no obligation</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Need an estimate?</h2>
            <p className="mt-4 max-w-prose text-[1.0625rem] leading-relaxed text-grade-800">
              We check the outside of the house, then the inside, then tell you where the water is
              getting in and what it will cost to stop it. You get it in writing whether or not
              you hire us.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton />
              <Link href="/contact/" className="cta-secondary">
                Book online
              </Link>
            </div>
          </div>
          <figure className="order-1 lg:order-2">
            <SmartImage
              name={pageImages.consultation.name}
              alt={pageImages.consultation.alt}
              sizes="(min-width: 1024px) 528px, 100vw"
              aspect="16 / 10"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
          </figure>
        </div>
      </section>

      {/* ── AREAS ───────────────────────────────────────────────────────── */}
      <section className="below-grade">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="eyebrow">Service areas</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Nashville and surrounding cities</h2>
          <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-limestone-200">
            The ground changes across the metro, and so does the right repair. Each city page covers
            what we find there.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {publishedCities.map((c) => (
              <article key={c.slug} className="rounded-2xl border border-grade-800 bg-white/5 p-5">
                <h3 className="text-lg font-extrabold text-limestone-50">{c.name}</h3>
                <p className="mt-1 text-sm text-grade-400">{c.county}</p>
                <p className="mt-3 text-sm leading-relaxed text-limestone-200">{c.housingStock}</p>
                <ul className="mt-4 space-y-1.5">
                  {publishedServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={pseoPath(s, c)}
                        className="text-sm text-water-300 underline decoration-grade-600 hover:text-white"
                      >
                        {s.shortName} in {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <Link href="/areas-we-serve/" className="cta-secondary mt-10">
            All service areas
          </Link>
        </div>
      </section>

      <ServiceAreaBand />

      {/* ── WHAT TO EXPECT ──────────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <figure className="mb-12">
            <SmartImage
              name={pageImages.inspection.name}
              alt={pageImages.inspection.alt}
              sizes="(min-width: 1152px) 1088px, 100vw"
              aspect="16 / 7"
              className="aspect-[16/7] w-full rounded-2xl object-cover object-[50%_35%]"
            />
          </figure>
          <WhatToExpect />
          <div className="mt-10">
            <TrustBadges />
          </div>
          <div className="mt-8">
            <AssociationLogos />
          </div>
        </div>
      </section>

      {/* ── GUARANTEE ───────────────────────────────────────────────────── */}
      <section className="border-y border-limestone-200 bg-limestone-100">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="grid items-start gap-10 sm:grid-cols-[minmax(0,180px)_1fr] sm:gap-12">
            <GuaranteeSeal className="mx-auto max-w-[180px]" />
            <div>
              <p className="eyebrow">Our promise</p>
              <h2 className="mt-3 text-3xl">We stand behind the written quote</h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-grade-800">
                Every job is done to a written scope. If the finished work does not match it, we
                come back and make it match.
              </p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {guaranteeCovers.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.9375rem] text-grade-800">
                    <Icon name="check" className="mt-1 h-4 w-4 text-water-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <CallButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ─────────────────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reviews reviews={reviews.slice(0, 3)} variant="grid" />
        </div>
      </section>

      {/* ── GUIDES ──────────────────────────────────────────────────────── */}
      <section className="border-t border-limestone-200 bg-limestone-100">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="eyebrow">Guides</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Basement and crawl space guides</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {allArticles()
              .slice(0, 4)
              .map((a) => {
                const lead = cardImage(a);
                return (
                  <li key={a.slug} className="card flex flex-col">
                    {lead && (
                      <Link href={`/blog/${a.slug}/`} className="block">
                        <SmartImage
                          name={lead.slot}
                          alt={lead.alt}
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          aspect="16 / 10"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </Link>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-water-700">
                        {a.cluster}
                      </p>
                      <h3 className="mt-2 text-base font-bold leading-snug">
                        <Link href={`/blog/${a.slug}/`} className="hover:text-water-700">
                          {a.title}
                        </Link>
                      </h3>
                      <p className="mt-auto pt-3 text-sm text-grade-600">{a.readingMinutes} min read</p>
                    </div>
                  </li>
                );
              })}
          </ul>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="border-t border-limestone-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <Faq faqs={homeFaqs} />
        </div>
      </section>

      {/* ── CLOSING CALL ────────────────────────────────────────────────── */}
      <section className="below-grade">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl sm:text-4xl">Water in your basement? Call us today.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-limestone-200">
            Free on-site inspection anywhere in {site.serviceAreaLabel}. {site.emergencyNote}.
          </p>
          <div className="mt-8 flex justify-center">
            <CallButton className="!min-h-[3.75rem] !px-8 !text-lg" />
          </div>
        </div>
      </section>
    </>
  );
}
