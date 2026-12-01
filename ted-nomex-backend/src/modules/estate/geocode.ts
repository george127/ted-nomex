import { logger } from "../../shared/logger.js";

type Coords = { latitude: number; longitude: number };

const cache = new Map<string, Coords | null>();

export async function geocodeLocation(location: string): Promise<Coords | null> {
  const key = location.trim().toLowerCase();
  if (!key) return null;
  if (cache.has(key)) return cache.get(key) ?? null;

  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", location);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "1");
  url.searchParams.set("addressdetails", "0");

  try {
    const res = await fetch(url.toString(), {
      headers: {
        "User-Agent": "Ted-Nomex/1.0 (contact: georgedarko127@gmail.com)",
        "Accept-Language": "en",
      },
    });
    if (!res.ok) {
      logger.warn(`Geocode failed (${res.status}) for "${location}"`);
      cache.set(key, null);
      return null;
    }
    const data = (await res.json()) as Array<{ lat: string; lon: string }>;
    if (!data.length) {
      logger.warn(`Geocode: no result for "${location}"`);
      cache.set(key, null);
      return null;
    }
    const latitude = Number(data[0].lat);
    const longitude = Number(data[0].lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      cache.set(key, null);
      return null;
    }
    const coords = { latitude, longitude };
    cache.set(key, coords);
    return coords;
  } catch (err) {
    logger.error(`Geocode error for "${location}"`, err);
    cache.set(key, null);
    return null;
  }
}
