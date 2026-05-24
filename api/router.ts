import { authRouter } from "./auth-router";
import { mediaRouter } from "./media-router";
import { scheduleRouter } from "./schedule-router";
import { membershipRouter } from "./membership-router";
import { contentRouter } from "./content-router";
import { statsRouter } from "./stats-router";
import { activityRouter } from "./activity-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  media: mediaRouter,
  schedule: scheduleRouter,
  membership: membershipRouter,
  content: contentRouter,
  stats: statsRouter,
  activity: activityRouter,
});

export type AppRouter = typeof appRouter;
