// Current MRP and stock of the childhood vaccines on /vaccine-prices, read from
// Caspian Pharmacy's public medicine search. Nothing about a visitor is read or
// stored. Cached at the edge for 10 minutes.
import { PRICE_SOURCE, readPrices } from "../src/data/vaccinePrices.js";

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "GET only" });
  }
  const items = await readPrices(PRICE_SOURCE);
  if (!Object.keys(items).length) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "price list not available" });
  }
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600, stale-while-revalidate=3600");
  return res.status(200).json({ items });
}
