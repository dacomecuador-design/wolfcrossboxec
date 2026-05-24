import { eq, desc, asc, and, sql } from "drizzle-orm";
import { getDb } from "./connection";
import { mediaItems, mediaCategories } from "@db/schema";

export async function findAllCategories() {
  return getDb().query.mediaCategories.findMany({ orderBy: [asc(mediaCategories.sortOrder)] });
}

export async function findCategoryById(id: number) {
  return getDb().query.mediaCategories.findFirst({ where: eq(mediaCategories.id, id) });
}

export async function createCategory(data: { name: string; slug: string; description?: string }) {
  const [result] = await getDb().insert(mediaCategories).values(data).$returningId();
  return findCategoryById(result.id);
}

export async function updateCategory(id: number, data: Partial<{ name: string; slug: string }>) {
  await getDb().update(mediaCategories).set(data).where(eq(mediaCategories.id, id));
  return findCategoryById(id);
}

export async function deleteCategory(id: number) {
  await getDb().delete(mediaCategories).where(eq(mediaCategories.id, id));
}

export async function findAllMediaItems(filters?: { type?: "image" | "video"; categoryId?: number; isFeatured?: boolean }) {
  const conditions = [];
  if (filters?.type) conditions.push(eq(mediaItems.type, filters.type));
  if (filters?.categoryId) conditions.push(eq(mediaItems.categoryId, filters.categoryId));
  if (filters?.isFeatured !== undefined) conditions.push(eq(mediaItems.isFeatured, filters.isFeatured));
  const where = conditions.length > 0 ? and(...conditions) : undefined;
  return getDb().query.mediaItems.findMany({ where, orderBy: [desc(mediaItems.createdAt)], with: { category: true } });
}

export async function findMediaItemById(id: number) {
  return getDb().query.mediaItems.findFirst({ where: eq(mediaItems.id, id), with: { category: true } });
}

export async function createMediaItem(data: any) {
  const [result] = await getDb().insert(mediaItems).values(data).$returningId();
  return findMediaItemById(result.id);
}

export async function updateMediaItem(id: number, data: any) {
  await getDb().update(mediaItems).set({ ...data, updatedAt: new Date() }).where(eq(mediaItems.id, id));
  return findMediaItemById(id);
}

export async function deleteMediaItem(id: number) {
  await getDb().delete(mediaItems).where(eq(mediaItems.id, id));
}

export async function getMediaStats() {
  const db = getDb();
  const [total] = await db.select({ count: sql<number>`count(*)` }).from(mediaItems);
  const [images] = await db.select({ count: sql<number>`count(*)` }).from(mediaItems).where(eq(mediaItems.type, "image"));
  const [videos] = await db.select({ count: sql<number>`count(*)` }).from(mediaItems).where(eq(mediaItems.type, "video"));
  return { total: total.count, images: images.count, videos: videos.count };
}
