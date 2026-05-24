import { eq, desc, asc, and } from "drizzle-orm";
import { getDb } from "./connection";
import { siteContent, banners } from "@db/schema";

export async function findAllContent(filters?: { section?: string }) {
  const where = filters?.section ? eq(siteContent.section, filters.section) : undefined;
  return getDb().query.siteContent.findMany({ where, orderBy: [asc(siteContent.section), asc(siteContent.key)] });
}

export async function findContentByKey(key: string) {
  return getDb().query.siteContent.findFirst({ where: eq(siteContent.key, key) });
}

export async function findContentById(id: number) {
  return getDb().query.siteContent.findFirst({ where: eq(siteContent.id, id) });
}

export async function createContent(data: any) {
  const [result] = await getDb().insert(siteContent).values(data).$returningId();
  return findContentById(result.id);
}

export async function updateContent(id: number, data: any) {
  await getDb().update(siteContent).set({ ...data, updatedAt: new Date() }).where(eq(siteContent.id, id));
  return findContentById(id);
}

export async function deleteContent(id: number) {
  await getDb().delete(siteContent).where(eq(siteContent.id, id));
}

export async function findAllBanners() {
  return getDb().query.banners.findMany({ orderBy: [desc(banners.priority), desc(banners.createdAt)] });
}

export async function findActiveBanners(position?: string) {
  const conditions = [eq(banners.isActive, true)];
  if (position) conditions.push(eq(banners.position, position as any));
  return getDb().query.banners.findMany({ where: and(...conditions), orderBy: [desc(banners.priority)] });
}

export async function findBannerById(id: number) {
  return getDb().query.banners.findFirst({ where: eq(banners.id, id) });
}

export async function createBanner(data: any) {
  const [result] = await getDb().insert(banners).values(data).$returningId();
  return findBannerById(result.id);
}

export async function updateBanner(id: number, data: any) {
  await getDb().update(banners).set({ ...data, updatedAt: new Date() }).where(eq(banners.id, id));
  return findBannerById(id);
}

export async function deleteBanner(id: number) {
  await getDb().delete(banners).where(eq(banners.id, id));
}
