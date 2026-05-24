import { z } from "zod";
import { createRouter, adminQuery } from "./middleware";
import * as activityQueries from "./queries/activity";

export const activityRouter = createRouter({
  list: adminQuery
    .input(z.object({ days: z.number().optional() }).optional())
    .query(({ input }) => activityQueries.findAllActivityLogs(input || {})),

  stats: adminQuery
    .input(z.object({ days: z.number().optional() }).optional())
    .query(({ input }) => activityQueries.getActivityStats(input?.days || 30)),
});
