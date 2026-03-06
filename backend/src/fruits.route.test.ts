import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "./app";
import { FRUITS_BY_MONTH, FRUITS, MONTHS } from "./fruits";

describe("GET /fruits", () => {
  it("returns seasonal fruits for a given month", async () => {
    const res = await request(app).get("/fruits?month=July");

    expect(res.status).toBe(200);
    expect(res.body.month).toBe("July");
    expect(res.body.availableMonths).toEqual([...MONTHS]);
    expect(Array.isArray(res.body.fruits)).toBe(true);

    const expectedIds = FRUITS_BY_MONTH["July"];
    expect(res.body.fruits).toHaveLength(expectedIds.length);

    for (const fruit of res.body.fruits) {
      expect(expectedIds).toContain(fruit.id);
      expect(fruit.name).toBe(FRUITS[fruit.id as keyof typeof FRUITS].name);
      expect(fruit.imageUrl).toContain(`/images/${fruit.id}.svg`);
    }
  });
});
