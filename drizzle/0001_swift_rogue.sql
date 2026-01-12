CREATE TABLE `predictions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`level` enum('global','national','state','local') NOT NULL,
	`category` varchar(64) NOT NULL,
	`title` text NOT NULL,
	`prediction` text NOT NULL,
	`confidence` int NOT NULL,
	`timeframe` varchar(128) NOT NULL,
	`reasoning` text NOT NULL,
	`status` enum('active','completed','failed') NOT NULL DEFAULT 'active',
	`actualOutcome` text,
	`accuracy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `predictions_id` PRIMARY KEY(`id`)
);
