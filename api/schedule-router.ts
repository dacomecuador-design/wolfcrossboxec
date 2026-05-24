import { z } from "zod";
import { createRouter, adminQuery, publicQuery } from "./middleware";
import * as scheduleQueries from "./queries/schedules";
import { createActivityLog } from "./queries/activity";

export const scheduleRouter = createRouter({
  // Public - landing page reads these
  listPublic: publicQuery.query(() => scheduleQueries.findAllSchedules()),

  // Admin only
  list: adminQuery.query(() => scheduleQueries.findAllSchedules()),

  create: adminQuery
    .input(z.object({
      dayOfWeek: z.enum(["monday","tuesday","wednesday","thursday","friday","saturday","sunday"]),
      startTime: z.string(), endTime: z.string(),
      classType: z.string().optional(), trainer: z.string().optional(),
      capacity: z.number().optional(), notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const result = await scheduleQueries.createSchedule(input);
      await createActivityLog({ userId: ctx.user.id, userName: ctx.user.name || "Admin", action: "create", entityType: "schedule", entityId: result?.id, details: `Schedule: ${input.dayOfWeek} ${input.startTime}-${input.endTime}` });
      return result;
    }),

  update: adminQuery
    .input(z.object({ id: z.number(), dayOfWeek: z.any().optional(), startTime: z.string().optional(), endTime: z.string().optional(), classType: z.string().optional(), trainer: z.string().optional(), isActive: z.boolean().optional() }))
    .mutation(async ({ input }) => { const { id, ...data } = input; return scheduleQueries.updateSchedule(id, data); }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => { await scheduleQueries.deleteSchedule(input.id); return { success: true }; }),

  stats: adminQuery.query(() => scheduleQueries.getScheduleStats()),

  // Special schedules
  specialList: adminQuery.query(() => scheduleQueries.findAllSpecialSchedules()),
  createSpecial: adminQuery
    .input(z.object({ title: z.string(), date: z.string(), isClosed: z.boolean().optional(), description: z.string().optional() }))
    .mutation(async ({ input }) => scheduleQueries.createSpecialSchedule(input)),
  updateSpecial: adminQuery
    .input(z.object({ id: z.number(), title: z.string().optional(), date: z.string().optional(), isClosed: z.boolean().optional() }))
    .mutation(async ({ input }) => { const { id, ...data } = input; return scheduleQueries.updateSpecialSchedule(id, data); }),
  deleteSpecial: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => { await scheduleQueries.deleteSpecialSchedule(input.id); return { success: true }; }),
});
