import { z } from "zod";
import { createRouter, adminQuery, publicQuery } from "./middleware";
import * as contentQueries from "./queries/content";

export const contentRouter = createRouter({
  // Public - landing page reads these
  listPublic: publicQuery.query(() => contentQueries.findAllContent()),
  byKeyPublic: publicQuery.input(z.object({ key: z.string() })).query(({ input }) => contentQueries.findContentByKey(input.key)),
  activeBannersPublic: publicQuery.query(() => contentQueries.findActiveBanners()),

  // Admin only
  list: adminQuery.query(() => contentQueries.findAllContent()),
  byId: adminQuery.input(z.object({ id: z.number() })).query(({ input }) => contentQueries.findContentById(input.id)),

  create: adminQuery
    .input(z.object({ key: z.string().min(1), section: z.string().min(1), value: z.string().min(1), label: z.string().optional() }))
    .mutation(({ input }) => contentQueries.createContent(input)),

  update: adminQuery
    .input(z.object({ id: z.number(), value: z.string().optional(), label: z.string().optional(), isActive: z.boolean().optional() }))
    .mutation(({ input }) => { const { id, ...data } = input; return contentQueries.updateContent(id, data); }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => { await contentQueries.deleteContent(input.id); return { success: true }; }),

  // Banners admin
  banners: adminQuery.query(() => contentQueries.findAllBanners()),
  createBanner: adminQuery
    .input(z.object({ title: z.string().min(1), subtitle: z.string().optional(), buttonText: z.string().optional(), buttonLink: z.string().optional(), position: z.enum(["hero","top","bottom","popup"]).optional(), priority: z.number().optional() }))
    .mutation(({ input }) => contentQueries.createBanner(input)),
  updateBanner: adminQuery
    .input(z.object({ id: z.number(), title: z.string().optional(), subtitle: z.string().optional(), isActive: z.boolean().optional() }))
    .mutation(({ input }) => { const { id, ...data } = input; return contentQueries.updateBanner(id, data); }),
  deleteBanner: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => { await contentQueries.deleteBanner(input.id); return { success: true }; }),
});
