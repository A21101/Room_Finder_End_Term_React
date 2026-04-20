/**
 * A curated pool of verified-working Unsplash interior/room photo IDs.
 * These have been selected to look like PG/apartment/room listings.
 */
const ROOM_PHOTO_IDS = [
  'photo-1631049307264-da0ec9d70304', // bedroom
  'photo-1616594039964-ae9021a400a0', // bedroom modern
  'photo-1522708323590-d24dbb6b0267', // cozy room
  'photo-1560448204-e02f11c3d0e2', // apartment
  'photo-1502005229762-cf1b2da7c5d6', // room interior
  'photo-1555854877-bab0e564b8d5', // bedroom
  'photo-1484154218962-a197022b5858', // interior
  'photo-1493809842364-78817add7ffb', // dining
  'photo-1556020685-ae41abfc9365', // bedroom cozy
  'photo-1513694203232-719a280e022f', // bedroom modern
  'photo-1507089947368-19c1da9775ae', // apartment
  'photo-1560185007-cde436f6a4d0', // living room
  'photo-1598928506311-c55ded91a20c', // bedroom clean
  'photo-1586023492125-27b2c045efd7', // living room
  'photo-1505693416388-ac5ce068fe85', // bedroom
  'photo-1540518614846-7eded433c457', // bedroom
  'photo-1522771739844-6a9f6d5f14af', // bedroom suite
  'photo-1519710164239-da123dc03ef4', // interior room
];

/**
 * Strips deprecated params and returns a clean Unsplash CDN URL.
 *
 * @param {string} url   - original image URL from data
 * @param {'card'|'hero'} size
 */
export function getImageUrl(url, size = 'card') {
  const w = size === 'hero' ? 1200 : 800;

  if (!url) return getFallbackUrl(0, size);

  // Extract photo ID from Unsplash URL  (e.g. photo-1499916078039-922301b0eb9b)
  const match = url.match(/(photo-[a-zA-Z0-9-]+)/);
  if (match) {
    return `https://images.unsplash.com/${match[1]}?auto=format&fit=crop&w=${w}&q=80`;
  }

  return url;
}

/**
 * Returns a curated fallback Unsplash URL using a room/interior photo.
 * Picks deterministically based on room id so the same room always gets the same fallback.
 *
 * @param {number} id   - room id
 * @param {'card'|'hero'} size
 */
export function getFallbackUrl(id = 0, size = 'card') {
  const w = size === 'hero' ? 1200 : 800;
  const photoId = ROOM_PHOTO_IDS[id % ROOM_PHOTO_IDS.length];
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&q=80`;
}
