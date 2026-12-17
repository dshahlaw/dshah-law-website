import { getEntry } from 'astro:content';

/** Firm details from src/content/site.json. */
export async function getSite() {
  const entry = await getEntry('site', 'firm');
  if (!entry) throw new Error('src/content/site.json must have a "firm" entry');
  const s = entry.data;
  const a = s.address;
  return {
    ...s,
    telHref: `tel:+1${s.phone.replaceAll('-', '')}`,
    cityLine: `${a.city}, ${a.province} ${a.postalCode}`,
    oneLine: `${a.street}, ${a.city}, ${a.province} ${a.postalCode}`,
    mapsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${a.street} ${a.city} ${a.provinceCode} ${a.postalCode}`,
    )}`,
    bookHref: s.calendlyUrl ?? '/#contact',
  };
}

export type Site = Awaited<ReturnType<typeof getSite>>;
