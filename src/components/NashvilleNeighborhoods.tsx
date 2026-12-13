import Link from 'next/link';
import { site, telHref } from '@/data/site';
import { PhoneIcon } from './CallButton';
import { SmartImage } from './SmartImage';
import { pageImages } from '@/data/site-images';

/**
 * Nashville neighborhoods and nearby cities that people search by name
 * ("basement waterproofing green hills tn", "basement leak repair donelson").
 * Each note is about the housing or the ground there, so the block says
 * something specific rather than repeating the place name.
 */
export const nashvilleAreas: { name: string; note: string; href?: string }[] = [
  {
    name: 'Downtown Nashville',
    note: 'Older brick and stone buildings near the Cumberland River. Below-grade rooms in these walls need water managed without sealing the masonry shut.',
  },
  {
    name: 'Green Hills',
    note: 'Mid-century ranch homes next to new infill. When a tall new house goes up on a tight lot, the drainage between neighbors often changes with it.',
  },
  {
    name: 'Belle Meade',
    note: 'Large older homes, many with full or partial basements, on lots that drain toward Richland Creek. Leaks often trace back to old footing drains.',
  },
  {
    name: 'Forest Hills',
    note: 'Hilly, wooded lots with houses cut into the slope. The uphill wall carries most of the water load, so that is where we look first.',
  },
  {
    name: 'Oak Hill',
    note: 'Sloped lots near Radnor Lake with many walk-out basements. Water usually arrives along the buried uphill side of the house.',
  },
  {
    name: 'Berry Hill',
    note: 'Small, older homes and converted buildings along Browns Creek. Crawl spaces and shallow basements here respond well to grading and discharge fixes.',
  },
  {
    name: 'Donelson',
    note: 'Mid-century homes between the Cumberland and Stones rivers, mostly on crawl spaces. Parts of the area flooded in 2010, and that history still shows.',
  },
  {
    name: 'Brentwood',
    note: 'Hillside lots in Williamson County where one wall holds back saturated soil after every heavy rain.',
    href: '/basement-waterproofing-brentwood-tn/',
  },
];

export function NashvilleNeighborhoods({ heading }: { heading?: string }) {
  return (
    <section aria-labelledby="neighborhoods-heading" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="eyebrow">Nashville neighborhoods</p>
        <h2 id="neighborhoods-heading" className="mt-3 text-3xl sm:text-4xl">
          {heading ?? 'Basement waterproofing and leak repair across Nashville'}
        </h2>
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-grade-800">
          We work in every part of Davidson County, plus Brentwood, Franklin and Hendersonville.
          Here is what we tend to find in the areas we get the most calls from.
        </p>

        <SmartImage
          name={pageImages.nashvilleAerial.name}
          alt={pageImages.nashvilleAerial.alt}
          sizes="(min-width: 1152px) 1088px, 100vw"
          aspect="16 / 6"
          className="mt-9 aspect-[16/9] w-full rounded-2xl object-cover sm:aspect-[16/6]"
        />

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nashvilleAreas.map((a) => (
            <li key={a.name} className="card p-5">
              <h3 className="text-lg font-bold">
                {a.href ? (
                  <Link href={a.href} className="hover:text-water-700">
                    {a.name}
                  </Link>
                ) : (
                  a.name
                )}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-grade-800">{a.note}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[0.9375rem] text-grade-800">
          Live somewhere else in the Nashville area?{' '}
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 font-display font-semibold text-primary underline decoration-water-500 decoration-2 underline-offset-4"
            data-conversion="call-neighborhoods"
          >
            <PhoneIcon />
            Call us at {site.phone.display}
          </a>
        </p>
      </div>
    </section>
  );
}
