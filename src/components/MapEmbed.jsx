import { SITE } from '../data/content.js';

// Google Map for the address in SITE.mapQuery (data/content.js). Shows nothing when it is empty.
export default function MapEmbed() {
  if (!SITE.mapQuery) return null;
  return (
    <iframe
      title="Map showing our location"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=15&output=embed`}
    />
  );
}
