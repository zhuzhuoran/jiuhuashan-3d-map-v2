export const encodeTripHash = places => '#trip=' + places.slice(0, 12).map(p => encodeURIComponent(p.n)).join(',');

export function parseTripHash(rawHash, resolvePlace) {
  if (!/^#?trip=/i.test(rawHash || '')) return null;
  const places = [], seen = new Set();
  let dropped = 0;
  for (const token of rawHash.replace(/^#?trip=/i, '').split(/,|%2C/i)) {
    let name;
    try { name = decodeURIComponent(token); } catch { dropped++; continue; }
    const place = name && resolvePlace(name);
    if (!place) { dropped++; continue; }
    if (seen.has(place.n)) continue;
    seen.add(place.n);
    if (places.length < 12) places.push(place);
    else dropped++;
  }
  return places.length ? {places, dropped} : null;
}
