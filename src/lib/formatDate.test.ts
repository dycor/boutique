import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("affiche la date à l'heure de Paris", () => {
    expect(formatDate("2026-12-09T23:30:00Z")).toBe("10 déc. 2026");
  });
});
