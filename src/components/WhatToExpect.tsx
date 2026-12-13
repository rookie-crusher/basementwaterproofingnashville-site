import { site } from '@/data/site';
import { Icon, type IconName } from './Icons';

/**
 * Differentiator grid, adapted from the structure that works on high-converting
 * contractor sites: six specific promises, each with a mechanism under it.
 *
 * Every item here is something the business actually controls. Generic claims
 * ("satisfaction guaranteed") are what make these blocks read as filler, so
 * each one names what happens instead of how it feels.
 */
const items: { title: string; body: string; icon: IconName }[] = [
  {
    title: 'Inspection before a price',
    body: 'A storm leak, a high water table and a plumbing leak look the same once the floor is wet. We find out which one you have, then quote.',
    icon: 'search',
  },
  {
    title: 'Written quote, every time',
    body: 'You get the work in writing before anything starts, detailed enough to compare with any other quote.',
    icon: 'clipboard',
  },
  {
    title: 'Fast answers by phone',
    body: `Call ${site.phone.display} and talk to someone who can answer questions and book your inspection.`,
    icon: 'phone',
  },
  {
    title: 'Local ground conditions',
    body: 'Water behaves differently on a Brentwood hillside than near Old Hickory Lake or in East Nashville. The repair is designed for your lot.',
    icon: 'layers',
  },
  {
    title: 'Tested under load',
    body: 'We run water through the finished system and check that it drains where it should before we leave.',
    icon: 'droplet',
  },
  {
    title: 'Permits handled where needed',
    body: 'Most interior drainage needs no permit. Structural work does, and we pull it when it is required.',
    icon: 'stamp',
  },
];

export function WhatToExpect() {
  return (
    <section aria-labelledby="expect-heading">
      <p className="eyebrow">What to expect</p>
      <h2 id="expect-heading" className="mt-3 text-3xl sm:text-4xl">
        What to expect when you call
      </h2>

      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.title} className="card p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-water-100 text-primary">
              <Icon name={it.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold leading-snug">{it.title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-grade-800">{it.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
