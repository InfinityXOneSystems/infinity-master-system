CREATE TABLE `calendarEvents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`leadId` int,
	`title` varchar(256) NOT NULL,
	`description` text,
	`startTime` timestamp NOT NULL,
	`endTime` timestamp NOT NULL,
	`location` varchar(512),
	`googleEventId` varchar(256),
	`reminderMinutes` int DEFAULT 15,
	`status` enum('scheduled','completed','cancelled') NOT NULL DEFAULT 'scheduled',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `calendarEvents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `keepNotes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`leadId` int,
	`title` varchar(256) NOT NULL,
	`content` text NOT NULL,
	`googleNoteId` varchar(256),
	`color` varchar(32) DEFAULT 'default',
	`pinned` int NOT NULL DEFAULT 0,
	`archived` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `keepNotes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(256) NOT NULL,
	`company` varchar(256),
	`title` varchar(256),
	`email` varchar(320),
	`phone` varchar(32),
	`source` varchar(128),
	`status` enum('new','contacted','qualified','proposal','negotiation','closed_won','closed_lost') NOT NULL DEFAULT 'new',
	`industry` varchar(128),
	`location` varchar(256),
	`notes` text,
	`score` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userVault` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`service` varchar(128) NOT NULL,
	`credentialType` varchar(64) NOT NULL,
	`encryptedData` text NOT NULL,
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userVault_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `workflowLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`leadId` int,
	`action` varchar(128) NOT NULL,
	`status` enum('pending','running','completed','failed') NOT NULL DEFAULT 'pending',
	`mode` enum('auto','hybrid','manual') NOT NULL,
	`input` text,
	`output` text,
	`errorMessage` text,
	`duration` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	CONSTRAINT `workflowLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `workflowSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`mode` enum('auto','hybrid','manual') NOT NULL DEFAULT 'hybrid',
	`autoScheduleFollowups` int NOT NULL DEFAULT 1,
	`autoCreateNotes` int NOT NULL DEFAULT 1,
	`syncGoogleCalendar` int NOT NULL DEFAULT 0,
	`syncGoogleKeep` int NOT NULL DEFAULT 0,
	`defaultFollowupDays` int NOT NULL DEFAULT 3,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `workflowSettings_id` PRIMARY KEY(`id`),
	CONSTRAINT `workflowSettings_userId_unique` UNIQUE(`userId`)
);
