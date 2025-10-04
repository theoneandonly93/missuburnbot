import fetch from 'node-fetch';
import { BIRDEYE_API_KEY } from './env';

const priceCache = new Map<string, { price: number; ts: number }>();
const TTL = 60 * 1000;

export async function getUsdPrice(mint: string): Promise<number | null> {
  const now = Date.now();
  const cached = priceCache.get(mint);
  if (cached && now - cached.ts < TTL) return cached.price;
  const url = `https://public-api.birdeye.so/defi/price?address=${mint}`;
  const res = await fetch(url, {
    headers: { 'x-api-key': BIRDEYE_API_KEY! },
  });
  if (!res.ok) return null;
  const data: any = await res.json();
  const price = data?.data?.value ?? null;
  if (price) priceCache.set(mint, { price, ts: now });
  return price;
}
