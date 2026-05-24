import { z } from "zod";
import { createRouter, adminQuery } from "./middleware";
import * as mediaQueries from "./queries/media";
import { createActivityLog } from "./queries/activity";

export const mediaRouter = createRouter({
  categories: adminQuery.query(() => mediaQueries.findAllCategories()),

  createCategory: adminQuery
    .input(z.object({ name: z.string().min(1), slug: z.string().min(1), description: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      const result = await mediaQueries.createCategory(input);
      await createActivityLog({ userId: ctx.user.id, userName: ctx.user.name || "Admin", action: "create", entityType: "media_category", entityId: result?.id, details: `Category created: ${input.name}` });
      return result;
    }),

  updateCategory: adminQuery
    .input(z.object({ id: z.number(), name: z.string().optional(), slug: z.string().optional() }))
    .mutation(async ({ input }) => { const { id, ...data } = input; return mediaQueries.updateCategory(id, data); }),

  deleteCategory: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => { await mediaQueries.deleteCategory(input.id); return { success: true }; }),

  items: adminQuery
    .input(z.object({ type: z.enum(["image", "video"]).optional(), categoryId: z.number().optional() }).optional())
    .query(({ input }) => mediaQueries.findAllMediaItems(input || {})),

  createItem: adminQuery
    .input(z.object({ title: z.string().min(1), type: z.enum(["image", "video"]), url: z.string().min(1), categoryId: z.number().optional(), isFeatured: z.boolean().optional() }))
    .mutation(async ({ ctx, input }) => {
      const result = await mediaQueries.createMediaItem({ ...input, uploadedBy: ctx.user.id });
      await createActivityLog({ userId: ctx.user.id, userName: ctx.user.name || "Admin", action: "create", entityType: "media_item", entityId: result?.id, details: `Media uploaded: ${input.title}` });
      return result;
    }),

  updateItem: adminQuery
    .input(z.object({ id: z.number(), title: z.string().optional(), categoryId: z.number().optional(), isFeatured: z.boolean().optional(), isActive: z.boolean().optional() }))
    .mutation(async ({ input }) => { const { id, ...data } = input; return mediaQueries.updateMediaItem(id, data); }),

  deleteItem: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await mediaQueries.deleteMediaItem(input.id);
      await createActivityLog({ userId: ctx.user.id, userName: ctx.user.name || "Admin", action: "delete", entityType: "media_item", entityId: input.id, details: `Media deleted #${input.id}` });
      return { success: true };
    }),

  toggleFeatured: adminQuery
    .input(z.object({ id: z.number(), isFeatured: z.boolean() }))
    .mutation(async ({ input }) => mediaQueries.updateMediaItem(input.id, { isFeatured: input.isFeatured })),

  stats: adminQuery.query(() => mediaQueries.getMediaStats()),
});
