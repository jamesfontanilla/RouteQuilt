import { unstable_cache } from "next/cache";

export async function getCachedJson<T>(key: string, url: string, revalidate = 900): Promise<T> {
  const read = unstable_cache(
    async () => {
      const response = await fetch(url, { next: { revalidate } });
      if (!response.ok) throw new Error(`Upstream request failed: ${response.status}`);
      return response.json() as Promise<T>;
    },
    ["routequilt", key, url],
    { revalidate },
  );
  return read();
}

export function isRateLimited(response: Response) {
  return response.status === 429;
}
