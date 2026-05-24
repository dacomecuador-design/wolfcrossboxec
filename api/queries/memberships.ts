import { eq, desc, sql } from "drizzle-orm";
import { getDb } from "./connection";
import { membershipPlans, priceHistory } from "@db/schema";

export async function findAllPlans() {
  return getDb().query.membershipPlans.findMany({ orderBy: [asc(membershipPlans.sortOrder)] });
}

import { asc } from "drizzle-orm";

export async function findActivePlans() {
  return getDb().query.membershipPlans.findMany({ where: eq(membershipPlans.isActive, true), orderBy: [asc(membershipPlans.sortOrder)] });
}

export async function findPlanById(id: number) {
  return getDb().query.membershipPlans.findFirst({ where: eq(membershipPlans.id, id), with: { priceHistory: { orderBy: [desc(priceHistory.createdAt)], limit: 10 } } });
}

export async function createPlan(data: any) {
  const [result] = await getDb().insert(membershipPlans).values(data).$returningId();
  return findPlanById(result.id);
}

export async function updatePlan(id: number, data: any) {
  const existing = await findPlanById(id);
  if (existing && data.currentPrice && data.currentPrice !== existing.currentPrice) {
    await getDb().insert(priceHistory).values({ planId: id, oldPrice: existing.currentPrice, newPrice: data.currentPrice, reason: data.description || "Price change" });
  }
  await getDb().update(membershipPlans).set({ ...data, updatedAt: new Date() }).where(eq(membershipPlans.id, id));
  return findPlanById(id);
}

export async function deletePlan(id: number) {
  await getDb().delete(priceHistory).where(eq(priceHistory.planId, id));
  await getDb().delete(membershipPlans).where(eq(membershipPlans.id, id));
}

export async function getPlanStats() {
  const [total] = await getDb().select({ count: sql<number>`count(*)` }).from(membershipPlans);
  const [active] = await getDb().select({ count: sql<number>`count(*)` }).from(membershipPlans).where(eq(membershipPlans.isActive, true));
  return { total: total.count, active: active.count };
}

export async function findPriceHistoryByPlan(planId: number) {
  return getDb().query.priceHistory.findMany({ where: eq(priceHistory.planId, planId), orderBy: [desc(priceHistory.createdAt)] });
}
