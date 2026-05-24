import { z } from "zod";
import { createRouter, adminQuery, publicQuery } from "./middleware";
import * as membershipQueries from "./queries/memberships";

export const membershipRouter = createRouter({
  listPublic: publicQuery.query(() => membershipQueries.findActivePlans()),

  list: adminQuery.query(() => membershipQueries.findAllPlans()),

  byId: adminQuery.input(z.object({ id: z.number() })).query(({ input }) => membershipQueries.findPlanById(input.id)),

  create: adminQuery
    .input(z.object({
      name: z.string().min(1), slug: z.string().min(1), description: z.string().optional(),
      duration: z.enum(["daily","weekly","monthly","quarterly","biannual","annual"]),
      currentPrice: z.string().min(1), promoPrice: z.string().optional(),
      sessionsPerWeek: z.number().optional(), isPopular: z.boolean().optional(),
    }))
    .mutation(({ input }) => membershipQueries.createPlan(input)),

  update: adminQuery
    .input(z.object({
      id: z.number(), name: z.string().optional(), slug: z.string().optional(),
      description: z.string().optional(), duration: z.any().optional(),
      currentPrice: z.string().optional(), promoPrice: z.string().optional(),
      sessionsPerWeek: z.number().optional(), isPopular: z.boolean().optional(), isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      const updateData: any = { ...data };
      if (data.promoPrice !== undefined) updateData.promoPrice = data.promoPrice || null;
      return membershipQueries.updatePlan(id, updateData);
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => { await membershipQueries.deletePlan(input.id); return { success: true }; }),

  priceHistory: adminQuery
    .input(z.object({ planId: z.number() }))
    .query(({ input }) => membershipQueries.findPriceHistoryByPlan(input.planId)),

  stats: adminQuery.query(() => membershipQueries.getPlanStats()),
});
