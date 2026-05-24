import { desc, sql, gte } from "drizzle-orm";
import { getDb } from "./connection";
import { activityLogs } from "@db/schema";

export async function createActivityLog(data: any) {
  const [result] = await getDb().insert(activityLogs).values(data).$returningId();
  return getDb().query.activityLogs.findFirst({ where: eq(activityLogs.id, result.id) });
}

import { eq } from "drizzle-orm";

export async function findAllActivityLogs(filters?: { days?: number }) {
  let where = undefined;
  if (filters?.days) {
    const since = new Date(); since.setDate(since.getDate() - filters.days);
    where = gte(activityLogs.createdAt, since);
  }
  return getDb().query.activityLogs.findMany({ where, orderBy: [desc(activityLogs.createdAt)] });
}

export async function getActivityStats(days: number = 30) {
  const since = new Date(); since.setDate(since.getDate() - days);
  const [total] = await getDb().select({ count: sql<number>`count(*)` }).from(activityLogs).where(gte(activityLogs.createdAt, since));
  const byAction = await getDb().select({ action: activityLogs.action, count: sql<number>`count(*)` })
    .from(activityLogs).where(gte(activityLogs.createdAt, since)).groupBy(activityLogs.action);
  return { total: total.count, byAction };
}
