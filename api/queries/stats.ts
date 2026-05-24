import { desc, sql, gte, eq } from "drizzle-orm";
import { getDb } from "./connection";
import { pageVisits, activityLogs, mediaItems, membershipPlans, schedules } from "@db/schema";

export async function recordPageVisit(data: { page: string; device?: "desktop" | "tablet" | "mobile" | "unknown"; sessionId?: string }) {
  await getDb().insert(pageVisits).values(data as any);
}

export async function getDashboardKPIs() {
  const db = getDb();
  const [totalUsers] = await db.select({ count: sql<number>`count(*)` }).from(sql`users`);
  const [totalMedia] = await db.select({ count: sql<number>`count(*)` }).from(mediaItems);
  const [totalPlans] = await db.select({ count: sql<number>`count(*)` }).from(membershipPlans);
  const [activePlans] = await db.select({ count: sql<number>`count(*)` }).from(membershipPlans).where(eq(membershipPlans.isActive, true));
  const [totalSchedules] = await db.select({ count: sql<number>`count(*)` }).from(schedules);

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);

  const [todayVisits] = await db.select({ count: sql<number>`count(*)` }).from(pageVisits).where(gte(pageVisits.createdAt, today));
  const [weeklyVisits] = await db.select({ count: sql<number>`count(*)` }).from(pageVisits).where(gte(pageVisits.createdAt, weekAgo));

  return {
    totalUsers: totalUsers?.count ?? 0,
    totalMedia: totalMedia?.count ?? 0,
    totalPlans: totalPlans?.count ?? 0,
    activePlans: activePlans?.count ?? 0,
    totalSchedules: totalSchedules?.count ?? 0,
    todayVisits: todayVisits?.count ?? 0,
    weeklyVisits: weeklyVisits?.count ?? 0,
  };
}

export async function getRecentActivity(limit: number = 10) {
  return getDb().query.activityLogs.findMany({ orderBy: [desc(activityLogs.createdAt)], limit });
}

export async function getDailyVisits(days: number = 7) {
  const since = new Date(); since.setDate(since.getDate() - days);
  return getDb().select({
    date: sql<string>`DATE(${pageVisits.createdAt})`,
    count: sql<number>`count(*)`,
  }).from(pageVisits).where(gte(pageVisits.createdAt, since))
    .groupBy(sql`DATE(${pageVisits.createdAt})`).orderBy(sql`DATE(${pageVisits.createdAt})`);
}
