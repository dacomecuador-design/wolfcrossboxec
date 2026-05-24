import { relations } from "drizzle-orm";
import { mediaItems, mediaCategories, membershipPlans, priceHistory } from "./schema";

export const mediaCategoriesRelations = relations(mediaCategories, ({ many }) => ({
  items: many(mediaItems),
}));

export const mediaItemsRelations = relations(mediaItems, ({ one }) => ({
  category: one(mediaCategories, {
    fields: [mediaItems.categoryId],
    references: [mediaCategories.id],
  }),
}));

export const membershipPlansRelations = relations(membershipPlans, ({ many }) => ({
  priceHistory: many(priceHistory),
}));

export const priceHistoryRelations = relations(priceHistory, ({ one }) => ({
  plan: one(membershipPlans, {
    fields: [priceHistory.planId],
    references: [membershipPlans.id],
  }),
}));
