import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  boolean,
  decimal,
  bigint,
  index,
} from "drizzle-orm/mysql-core";

// ============================================
// USERS (OAuth + local auth)
// ============================================
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin", "superadmin"]).default("user").notNull(),
  phone: varchar("phone", { length: 50 }),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============================================
// MEDIA CATEGORIES
// ============================================
export const mediaCategories = mysqlTable("media_categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MediaCategory = typeof mediaCategories.$inferSelect;

// ============================================
// MEDIA ITEMS (gallery images & videos)
// ============================================
export const mediaItems = mysqlTable(
  "media_items",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    type: mysqlEnum("type", ["image", "video"]).notNull(),
    url: text("url").notNull(),
    thumbnailUrl: text("thumbnailUrl"),
    categoryId: bigint("categoryId", { mode: "number", unsigned: true }),
    isFeatured: boolean("isFeatured").default(false).notNull(),
    fileSize: int("fileSize"),
    mimeType: varchar("mimeType", { length: 100 }),
    uploadedBy: bigint("uploadedBy", { mode: "number", unsigned: true }),
    sortOrder: int("sortOrder").default(0).notNull(),
    viewCount: int("viewCount").default(0).notNull(),
    downloadCount: int("downloadCount").default(0).notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => ({
    categoryIdx: index("media_category_idx").on(table.categoryId),
    typeIdx: index("media_type_idx").on(table.type),
  })
);

export type MediaItem = typeof mediaItems.$inferSelect;

// ============================================
// SCHEDULES
// ============================================
export const schedules = mysqlTable(
  "schedules",
  {
    id: serial("id").primaryKey(),
    dayOfWeek: mysqlEnum("dayOfWeek", [
      "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
    ]).notNull(),
    startTime: varchar("startTime", { length: 10 }).notNull(),
    endTime: varchar("endTime", { length: 10 }).notNull(),
    classType: varchar("classType", { length: 100 }).default("CrossFit").notNull(),
    trainer: varchar("trainer", { length: 255 }),
    capacity: int("capacity").default(20),
    notes: text("notes"),
    isActive: boolean("isActive").default(true).notNull(),
    sortOrder: int("sortOrder").default(0).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => ({
    dayIdx: index("schedule_day_idx").on(table.dayOfWeek),
  })
);

export type Schedule = typeof schedules.$inferSelect;

// ============================================
// SPECIAL SCHEDULES (holidays, events)
// ============================================
export const specialSchedules = mysqlTable(
  "special_schedules",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    date: varchar("date", { length: 20 }).notNull(),
    startTime: varchar("startTime", { length: 10 }),
    endTime: varchar("endTime", { length: 10 }),
    isClosed: boolean("isClosed").default(false).notNull(),
    classType: varchar("classType", { length: 100 }),
    trainer: varchar("trainer", { length: 255 }),
    recurring: mysqlEnum("recurring", ["none", "weekly", "monthly", "yearly"]).default("none").notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    createdBy: bigint("createdBy", { mode: "number", unsigned: true }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => ({
    dateIdx: index("special_date_idx").on(table.date),
  })
);

export type SpecialSchedule = typeof specialSchedules.$inferSelect;

// ============================================
// MEMBERSHIP PLANS
// ============================================
export const membershipPlans = mysqlTable("membership_plans", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  duration: mysqlEnum("duration", ["daily", "weekly", "monthly", "quarterly", "biannual", "annual"]).notNull(),
  sessionsPerWeek: int("sessionsPerWeek"),
  includesPersonalTraining: boolean("includesPersonalTraining").default(false).notNull(),
  includesNutrition: boolean("includesNutrition").default(false).notNull(),
  includesOpenGym: boolean("includesOpenGym").default(true).notNull(),
  currentPrice: decimal("currentPrice", { precision: 10, scale: 2 }).notNull(),
  promoPrice: decimal("promoPrice", { precision: 10, scale: 2 }),
  promoEndsAt: timestamp("promoEndsAt"),
  isPopular: boolean("isPopular").default(false).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export type MembershipPlan = typeof membershipPlans.$inferSelect;

// ============================================
// PRICE HISTORY
// ============================================
export const priceHistory = mysqlTable(
  "price_history",
  {
    id: serial("id").primaryKey(),
    planId: bigint("planId", { mode: "number", unsigned: true }).notNull(),
    oldPrice: decimal("oldPrice", { precision: 10, scale: 2 }).notNull(),
    newPrice: decimal("newPrice", { precision: 10, scale: 2 }).notNull(),
    changedBy: bigint("changedBy", { mode: "number", unsigned: true }),
    reason: text("reason"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    planIdx: index("price_plan_idx").on(table.planId),
  })
);

// ============================================
// SITE CONTENT (editable homepage text)
// ============================================
export const siteContent = mysqlTable(
  "site_content",
  {
    id: serial("id").primaryKey(),
    key: varchar("key", { length: 100 }).notNull().unique(),
    section: varchar("section", { length: 100 }).notNull(),
    contentType: mysqlEnum("contentType", ["text", "html", "markdown", "json"]).default("text").notNull(),
    value: text("value").notNull(),
    label: varchar("label", { length: 255 }),
    description: text("description"),
    isActive: boolean("isActive").default(true).notNull(),
    updatedBy: bigint("updatedBy", { mode: "number", unsigned: true }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => ({
    sectionIdx: index("content_section_idx").on(table.section),
  })
);

export type SiteContent = typeof siteContent.$inferSelect;

// ============================================
// BANNERS
// ============================================
export const banners = mysqlTable(
  "banners",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    subtitle: text("subtitle"),
    imageUrl: text("imageUrl"),
    buttonText: varchar("buttonText", { length: 100 }),
    buttonLink: text("buttonLink"),
    backgroundColor: varchar("backgroundColor", { length: 20 }),
    textColor: varchar("textColor", { length: 20 }),
    position: mysqlEnum("position", ["hero", "top", "bottom", "popup"]).default("top").notNull(),
    startDate: timestamp("startDate"),
    endDate: timestamp("endDate"),
    isActive: boolean("isActive").default(true).notNull(),
    priority: int("priority").default(0).notNull(),
    createdBy: bigint("createdBy", { mode: "number", unsigned: true }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => ({
    positionIdx: index("banner_position_idx").on(table.position),
  })
);

export type Banner = typeof banners.$inferSelect;

// ============================================
// ACTIVITY LOGS (audit trail)
// ============================================
export const activityLogs = mysqlTable(
  "activity_logs",
  {
    id: serial("id").primaryKey(),
    userId: bigint("userId", { mode: "number", unsigned: true }),
    userName: varchar("userName", { length: 255 }),
    action: mysqlEnum("action", [
      "create", "update", "delete", "login", "logout", "publish", "unpublish", "backup", "settings_change",
    ]).notNull(),
    entityType: varchar("entityType", { length: 50 }).notNull(),
    entityId: bigint("entityId", { mode: "number", unsigned: true }),
    details: text("details"),
    ipAddress: varchar("ipAddress", { length: 45 }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    userIdx: index("activity_user_idx").on(table.userId),
    createdIdx: index("activity_created_idx").on(table.createdAt),
  })
);

// ============================================
// PAGE VISITS (analytics)
// ============================================
export const pageVisits = mysqlTable(
  "page_visits",
  {
    id: serial("id").primaryKey(),
    page: varchar("page", { length: 255 }).notNull(),
    referrer: text("referrer"),
    ipAddress: varchar("ipAddress", { length: 45 }),
    userAgent: text("userAgent"),
    device: mysqlEnum("device", ["desktop", "tablet", "mobile", "unknown"]).default("unknown").notNull(),
    sessionId: varchar("sessionId", { length: 255 }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    pageIdx: index("page_visit_page_idx").on(table.page),
    createdIdx: index("page_visit_created_idx").on(table.createdAt),
  })
);
