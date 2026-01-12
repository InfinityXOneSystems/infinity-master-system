CREATE TABLE `agent_actions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`actionType` varchar(100) NOT NULL,
	`actionData` json,
	`status` enum('success','failed','pending') DEFAULT 'pending',
	`result` text,
	`triggeredBy` varchar(100),
	`executedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `agent_actions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `agent_memory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`conversationHistory` json,
	`userVision` text,
	`completedSteps` json,
	`learnedPreferences` json,
	`autonomousActions` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agent_memory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `holdings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`portfolioId` int NOT NULL,
	`userId` int NOT NULL,
	`symbol` varchar(20) NOT NULL,
	`assetType` enum('crypto','stock','forex') DEFAULT 'crypto',
	`amount` decimal(20,8) NOT NULL,
	`avgBuyPrice` decimal(15,2) NOT NULL,
	`currentPrice` decimal(15,2),
	`currentValue` decimal(15,2),
	`profitLoss` decimal(15,2),
	`profitLossPercent` decimal(5,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `holdings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`address` text,
	`propertyType` varchar(100),
	`county` varchar(100),
	`city` varchar(100),
	`state` varchar(2),
	`zipCode` varchar(10),
	`distressScore` int,
	`dealProbability` int,
	`urgency` enum('low','medium','high','critical'),
	`estimatedDiscount` decimal(5,2),
	`aiAnalysis` json,
	`source` varchar(255),
	`sourceUrl` text,
	`status` enum('new','contacted','qualified','disqualified','closed') DEFAULT 'new',
	`syncedToCalendar` boolean DEFAULT false,
	`syncedToDrive` boolean DEFAULT false,
	`syncedToKeep` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `portfolios` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalBalance` decimal(15,2) DEFAULT '100000.00',
	`cashBalance` decimal(15,2) DEFAULT '100000.00',
	`cryptoValue` decimal(15,2) DEFAULT '0.00',
	`profitLoss` decimal(15,2) DEFAULT '0.00',
	`profitLossPercent` decimal(5,2) DEFAULT '0.00',
	`autoTradingEnabled` boolean DEFAULT false,
	`autoTradingRiskLevel` enum('conservative','moderate','aggressive') DEFAULT 'moderate',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `portfolios_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `transactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`portfolioId` int NOT NULL,
	`userId` int NOT NULL,
	`type` enum('buy','sell') NOT NULL,
	`symbol` varchar(20) NOT NULL,
	`amount` decimal(20,8) NOT NULL,
	`price` decimal(15,2) NOT NULL,
	`totalValue` decimal(15,2) NOT NULL,
	`executedBy` enum('user','agent') DEFAULT 'user',
	`executedAt` timestamp NOT NULL DEFAULT (now()),
	`aiReasoning` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `transactions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vault` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`service` varchar(255) NOT NULL,
	`credentialType` varchar(100) NOT NULL,
	`encryptedValue` text NOT NULL,
	`label` varchar(255),
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `vault_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `industry` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `targetRegion` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `investmentGoals` text;--> statement-breakpoint
ALTER TABLE `users` ADD `riskTolerance` enum('low','medium','high') DEFAULT 'medium';--> statement-breakpoint
ALTER TABLE `users` ADD `agentMode` enum('auto','hybrid','manual') DEFAULT 'hybrid' NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `agentEnabled` boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `gmailConnected` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `users` ADD `calendarConnected` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `users` ADD `driveConnected` boolean DEFAULT false;