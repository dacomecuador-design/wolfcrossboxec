CREATE TABLE `activity_logs` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`userId` bigint unsigned,
	`userName` varchar(255),
	`action` enum('create','update','delete','login','logout','publish','unpublish','backup','settings_change') NOT NULL,
	`entityType` varchar(50) NOT NULL,
	`entityId` bigint unsigned,
	`details` text,
	`ipAddress` varchar(45),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activity_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `banners` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`subtitle` text,
	`imageUrl` text,
	`buttonText` varchar(100),
	`buttonLink` text,
	`backgroundColor` varchar(20),
	`textColor` varchar(20),
	`position` enum('hero','top','bottom','popup') NOT NULL DEFAULT 'top',
	`startDate` timestamp,
	`endDate` timestamp,
	`isActive` boolean NOT NULL DEFAULT true,
	`priority` int NOT NULL DEFAULT 0,
	`createdBy` bigint unsigned,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `banners_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `media_categories` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`description` text,
	`sortOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `media_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `media_categories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `media_items` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`type` enum('image','video') NOT NULL,
	`url` text NOT NULL,
	`thumbnailUrl` text,
	`categoryId` bigint unsigned,
	`isFeatured` boolean NOT NULL DEFAULT false,
	`fileSize` int,
	`mimeType` varchar(100),
	`uploadedBy` bigint unsigned,
	`sortOrder` int NOT NULL DEFAULT 0,
	`viewCount` int NOT NULL DEFAULT 0,
	`downloadCount` int NOT NULL DEFAULT 0,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `media_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `membership_plans` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`description` text,
	`duration` enum('daily','weekly','monthly','quarterly','biannual','annual') NOT NULL,
	`sessionsPerWeek` int,
	`includesPersonalTraining` boolean NOT NULL DEFAULT false,
	`includesNutrition` boolean NOT NULL DEFAULT false,
	`includesOpenGym` boolean NOT NULL DEFAULT true,
	`currentPrice` decimal(10,2) NOT NULL,
	`promoPrice` decimal(10,2),
	`promoEndsAt` timestamp,
	`isPopular` boolean NOT NULL DEFAULT false,
	`isActive` boolean NOT NULL DEFAULT true,
	`sortOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `membership_plans_id` PRIMARY KEY(`id`),
	CONSTRAINT `membership_plans_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `page_visits` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`page` varchar(255) NOT NULL,
	`referrer` text,
	`ipAddress` varchar(45),
	`userAgent` text,
	`device` enum('desktop','tablet','mobile','unknown') NOT NULL DEFAULT 'unknown',
	`sessionId` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `page_visits_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `price_history` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`planId` bigint unsigned NOT NULL,
	`oldPrice` decimal(10,2) NOT NULL,
	`newPrice` decimal(10,2) NOT NULL,
	`changedBy` bigint unsigned,
	`reason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `price_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `schedules` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`dayOfWeek` enum('monday','tuesday','wednesday','thursday','friday','saturday','sunday') NOT NULL,
	`startTime` varchar(10) NOT NULL,
	`endTime` varchar(10) NOT NULL,
	`classType` varchar(100) NOT NULL DEFAULT 'CrossFit',
	`trainer` varchar(255),
	`capacity` int DEFAULT 20,
	`notes` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`sortOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `schedules_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `site_content` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`key` varchar(100) NOT NULL,
	`section` varchar(100) NOT NULL,
	`contentType` enum('text','html','markdown','json') NOT NULL DEFAULT 'text',
	`value` text NOT NULL,
	`label` varchar(255),
	`description` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`updatedBy` bigint unsigned,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `site_content_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_content_key_unique` UNIQUE(`key`)
);
--> statement-breakpoint
CREATE TABLE `special_schedules` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`date` varchar(20) NOT NULL,
	`startTime` varchar(10),
	`endTime` varchar(10),
	`isClosed` boolean NOT NULL DEFAULT false,
	`classType` varchar(100),
	`trainer` varchar(255),
	`recurring` enum('none','weekly','monthly','yearly') NOT NULL DEFAULT 'none',
	`isActive` boolean NOT NULL DEFAULT true,
	`createdBy` bigint unsigned,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `special_schedules_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`unionId` varchar(255) NOT NULL,
	`name` varchar(255),
	`email` varchar(320),
	`avatar` text,
	`role` enum('user','admin','superadmin') NOT NULL DEFAULT 'user',
	`phone` varchar(50),
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	`lastSignInAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_unionId_unique` UNIQUE(`unionId`)
);
--> statement-breakpoint
CREATE INDEX `activity_user_idx` ON `activity_logs` (`userId`);--> statement-breakpoint
CREATE INDEX `activity_created_idx` ON `activity_logs` (`createdAt`);--> statement-breakpoint
CREATE INDEX `banner_position_idx` ON `banners` (`position`);--> statement-breakpoint
CREATE INDEX `media_category_idx` ON `media_items` (`categoryId`);--> statement-breakpoint
CREATE INDEX `media_type_idx` ON `media_items` (`type`);--> statement-breakpoint
CREATE INDEX `page_visit_page_idx` ON `page_visits` (`page`);--> statement-breakpoint
CREATE INDEX `page_visit_created_idx` ON `page_visits` (`createdAt`);--> statement-breakpoint
CREATE INDEX `price_plan_idx` ON `price_history` (`planId`);--> statement-breakpoint
CREATE INDEX `schedule_day_idx` ON `schedules` (`dayOfWeek`);--> statement-breakpoint
CREATE INDEX `content_section_idx` ON `site_content` (`section`);--> statement-breakpoint
CREATE INDEX `special_date_idx` ON `special_schedules` (`date`);