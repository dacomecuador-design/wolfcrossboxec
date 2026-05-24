import { eq, asc, desc, sql } from "drizzle-orm";
import { getDb } from "./connection";
import { schedules, specialSchedules } from "@db/schema";

export async function findAllSchedules() {
  return getDb().query.schedules.findMany({ orderBy: [asc(schedules.sortOrder), asc(schedules.startTime)] });
}

export async function findScheduleById(id: number) {
  return getDb().query.schedules.findFirst({ where: eq(schedules.id, id) });
}

export async function createSchedule(data: any) {
  const [result] = await getDb().insert(schedules).values(data).$returningId();
  return findScheduleById(result.id);
}

export async function updateSchedule(id: number, data: any) {
  await getDb().update(schedules).set({ ...data, updatedAt: new Date() }).where(eq(schedules.id, id));
  return findScheduleById(id);
}

export async function deleteSchedule(id: number) {
  await getDb().delete(schedules).where(eq(schedules.id, id));
}

export async function getScheduleStats() {
  const [total] = await getDb().select({ count: sql<number>`count(*)` }).from(schedules);
  const [active] = await getDb().select({ count: sql<number>`count(*)` }).from(schedules).where(eq(schedules.isActive, true));
  return { total: total.count, active: active.count };
}

export async function findAllSpecialSchedules() {
  return getDb().query.specialSchedules.findMany({ orderBy: [desc(specialSchedules.date)] });
}

export async function createSpecialSchedule(data: any) {
  const [result] = await getDb().insert(specialSchedules).values(data).$returningId();
  return getDb().query.specialSchedules.findFirst({ where: eq(specialSchedules.id, result.id) });
}

export async function updateSpecialSchedule(id: number, data: any) {
  await getDb().update(specialSchedules).set({ ...data, updatedAt: new Date() }).where(eq(specialSchedules.id, id));
  return getDb().query.specialSchedules.findFirst({ where: eq(specialSchedules.id, id) });
}

export async function deleteSpecialSchedule(id: number) {
  await getDb().delete(specialSchedules).where(eq(specialSchedules.id, id));
}
