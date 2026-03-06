export type Fruit = {
  id: string;
  name: string;
  imageUrl: string;
};

export type FruitsResponse = {
  month: string;
  availableMonths: string[];
  fruits: Fruit[];
};

const API_BASE =
  (import.meta.env.VITE_API_BASE as string | undefined) ??
  "http://localhost:4000";

export async function fetchFruitsByMonth(
  month: string | null,
  signal?: AbortSignal
): Promise<FruitsResponse> {
  const url = new URL("/fruits", API_BASE);
  if (month) url.searchParams.set("month", month);

  const res = await fetch(url, { signal });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(
      `Request failed (${res.status}): ${text || res.statusText || "Unknown error"}`
    );
  }
  return (await res.json()) as FruitsResponse;
}

