import { beforeEach, describe, expect, it } from "vitest";
import { parseProjectSort } from "@/lib/constants";
import { db } from "@/lib/db";
import { listApprovedProjects } from "@/server/projects";

let ownerId: string;

// Three approved projects with different amounts, returns and dates, plus one pending one.
async function seed() {
  const make = (name: string, requiredAmount: number, expectedReturn: number, createdAt: string, status = "APPROVED") =>
    db.project.create({
      data: {
        ownerId,
        status,
        name,
        description: "A project used in sorting tests.",
        category: "Technology",
        requiredAmount,
        expectedReturn,
        createdAt: new Date(createdAt),
      },
    });
  await make("Small", 10000, 15, "2026-01-01");
  await make("Large", 90000, 8, "2026-02-01");
  await make("Medium", 50000, 22, "2026-03-01");
  await make("Hidden", 1, 99, "2026-04-01", "PENDING");
}

const names = (list: { name: string }[]) => list.map((p) => p.name);

beforeEach(async () => {
  await db.user.deleteMany();
  const owner = await db.user.create({
    data: { name: "Omar Owner", email: "owner@example.com", passwordHash: "x", role: "OWNER" },
  });
  ownerId = owner.id;
  await seed();
});

describe("listApprovedProjects sorting", () => {
  it("lists newest first by default", async () => {
    expect(names(await listApprovedProjects())).toEqual(["Medium", "Large", "Small"]);
  });

  it("sorts by highest expected return", async () => {
    expect(names(await listApprovedProjects({ sort: "return" }))).toEqual(["Medium", "Small", "Large"]);
  });

  it("sorts by lowest required amount", async () => {
    expect(names(await listApprovedProjects({ sort: "amount-asc" }))).toEqual(["Small", "Medium", "Large"]);
  });

  it("sorts by highest required amount", async () => {
    expect(names(await listApprovedProjects({ sort: "amount-desc" }))).toEqual(["Large", "Medium", "Small"]);
  });

  it("keeps filters working together with sorting", async () => {
    const list = await listApprovedProjects({ minReturn: 10, sort: "amount-asc" });
    expect(names(list)).toEqual(["Small", "Medium"]);
  });

  it("breaks ties by newest first", async () => {
    await db.project.create({
      data: {
        ownerId,
        status: "APPROVED",
        name: "Large twin",
        description: "Same amount as Large, but newer.",
        category: "Technology",
        requiredAmount: 90000,
        expectedReturn: 5,
        createdAt: new Date("2026-05-01"),
      },
    });
    expect(names(await listApprovedProjects({ sort: "amount-desc" }))).toEqual([
      "Large twin",
      "Large",
      "Medium",
      "Small",
    ]);
  });
});

describe("parseProjectSort", () => {
  it.each(["newest", "return", "amount-asc", "amount-desc"])("accepts %s", (value) => {
    expect(parseProjectSort(value)).toBe(value);
  });

  it.each([undefined, "", "price", "RETURN"])("falls back to newest for %s", (value) => {
    expect(parseProjectSort(value)).toBe("newest");
  });
});
