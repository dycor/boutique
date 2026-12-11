import { vi } from "vitest";

/** Remplace fetch par une réponse JSON fixe. À combiner avec vi.restoreAllMocks(). */
export function mockFetch(body: unknown, status = 200) {
  return vi.spyOn(globalThis, "fetch").mockImplementation(
    async () =>
      new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" },
      }),
  );
}
