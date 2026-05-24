import { z } from "zod";
import { createRouter, adminQuery, publicQuery } from "./middleware";
import * as statsQueries from "./queries/stats";

export const statsRouter = createRouter({
  recordVisit: publicQuery
    .input(z.object({ page: z.string(), device: z.enum(["desktop","tablet","mobile","unknown"]).optional() }).optional())
    .mutation(({ input }) => statsQueries.recordPageVisit(input || { page: "/" })),

  dashboard: adminQuery.query(() => statsQueries.getDashboardKPIs()),
  recentActivity: adminQuery.input(z.object({ limit: z.number().optional() }).optional()).query(({ input }) => statsQueries.getRecentActivity(input?.limit || 10)),
  dailyVisits: adminQuery.input(z.object({ days: z.number().optional() }).optional()).query(({ input }) => statsQueries.getDailyVisits(input?.days || 7)),
});
