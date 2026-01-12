CREATE TABLE `agents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`title` varchar(256) NOT NULL,
	`specialty` varchar(128) NOT NULL,
	`description` text NOT NULL,
	`avatar` varchar(512),
	`personality` text NOT NULL,
	`systemPrompt` text NOT NULL,
	`isCustom` int NOT NULL DEFAULT 0,
	`createdBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `financialPredictions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`assetType` enum('stocks','crypto','forex','commodities') NOT NULL,
	`symbol` varchar(32) NOT NULL,
	`assetName` varchar(128) NOT NULL,
	`currentPrice` int NOT NULL,
	`predictedPrice` int NOT NULL,
	`predictedChange` int NOT NULL,
	`confidence` int NOT NULL,
	`timeframe` varchar(64) NOT NULL,
	`reasoning` text NOT NULL,
	`status` enum('active','completed','failed') NOT NULL DEFAULT 'active',
	`actualPrice` int,
	`accuracy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`expiresAt` timestamp NOT NULL,
	CONSTRAINT `financialPredictions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `intelligenceLibrary` (
	`id` int AUTO_INCREMENT NOT NULL,
	`category` varchar(128) NOT NULL,
	`title` varchar(256) NOT NULL,
	`content` text NOT NULL,
	`source` varchar(512),
	`tags` text,
	`relevanceScore` int DEFAULT 0,
	`indexed` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `intelligenceLibrary_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `messageLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`campaignId` int,
	`recipient` varchar(256) NOT NULL,
	`type` varchar(32) NOT NULL,
	`status` varchar(32) NOT NULL,
	`message` text NOT NULL,
	`response` text,
	`sentAt` timestamp NOT NULL DEFAULT (now()),
	`deliveredAt` timestamp,
	`respondedAt` timestamp,
	CONSTRAINT `messageLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `messagingCampaigns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`type` varchar(32) NOT NULL,
	`status` varchar(32) NOT NULL DEFAULT 'draft',
	`targetAudience` text,
	`message` text NOT NULL,
	`schedule` timestamp,
	`sentCount` int NOT NULL DEFAULT 0,
	`deliveredCount` int NOT NULL DEFAULT 0,
	`responseCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `messagingCampaigns_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `onboardingResponses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`question1` text,
	`question2` text,
	`question3` text,
	`question4` text,
	`question5` text,
	`selectedAgentId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `onboardingResponses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `scrapedData` (
	`id` int AUTO_INCREMENT NOT NULL,
	`jobId` int NOT NULL,
	`dataType` varchar(64) NOT NULL,
	`data` text NOT NULL,
	`source` varchar(512),
	`quality` int DEFAULT 0,
	`processed` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `scrapedData_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `scraperJobs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`type` varchar(64) NOT NULL,
	`status` varchar(32) NOT NULL DEFAULT 'idle',
	`lastRun` timestamp,
	`nextRun` timestamp,
	`recordsCollected` int NOT NULL DEFAULT 0,
	`config` text,
	`errorMessage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `scraperJobs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userPredictions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`predictionId` int NOT NULL,
	`direction` enum('up','down') NOT NULL,
	`targetPrice` int NOT NULL,
	`stakeAmount` int NOT NULL,
	`potentialReward` int NOT NULL,
	`status` enum('pending','won','lost') NOT NULL DEFAULT 'pending',
	`actualReward` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userPredictions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userStats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalPredictions` int NOT NULL DEFAULT 0,
	`wins` int NOT NULL DEFAULT 0,
	`losses` int NOT NULL DEFAULT 0,
	`winRate` int NOT NULL DEFAULT 0,
	`totalCoins` int NOT NULL DEFAULT 1000,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userStats_id` PRIMARY KEY(`id`),
	CONSTRAINT `userStats_userId_unique` UNIQUE(`userId`)
);
