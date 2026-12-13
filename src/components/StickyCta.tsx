import { site, telHref } from '@/data/site';
import { PhoneIcon } from './CallButton';

/**
 * Phones only: a fixed black bar at the bottom of the screen. The whole bar is
 * the call link, so the tap target is the full width. No JavaScript; the
 * safe-area padding keeps it clear of the iOS home indicator.
 */
export function StickyCta() {
  return (
    <a
      href={telHref}
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-2.5 bg-ink px-4 pt-3.5 font-display text-[1.0625rem] font-semibold text-white shadow-[0_-4px_16px_rgb(0_0_0/0.25)] sm:hidden"
      style={{ paddingBottom: 'calc(0.875rem + env(safe-area-inset-bottom))' }}
      data-conversion="call-sticky"
      aria-label={`Call ${site.brand} at ${site.phone.display}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-water-500 text-white">
        <PhoneIcon />
      </span>
      <span>
        Call us at <span className="font-bold">{site.phone.display}</span>
      </span>
    </a>
  );
}
