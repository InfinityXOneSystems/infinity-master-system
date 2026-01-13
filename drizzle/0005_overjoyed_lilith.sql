CREATE TABLE `agent_blueprints` (
	`id` varchar(191) NOT NULL,
	`industry` varchar(100) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`personality` json NOT NULL,
	`tools` json NOT NULL,
	`workflows` json NOT NULL,
	`prompts` json NOT NULL,
	`is_active` boolean NOT NULL DEFAULT true,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agent_blueprints_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `agent_memory` (
	`id` varchar(191) NOT NULL,
	`user_id` varchar(191) NOT NULL,
	`conversation_id` varchar(191) NOT NULL,
	`role` varchar(50) NOT NULL,
	`content` text NOT NULL,
	`metadata` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `agent_memory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_agents` (
	`id` varchar(191) NOT NULL,
	`user_id` varchar(191) NOT NULL,
	`blueprint_id` varchar(191),
	`name` varchar(255) NOT NULL,
	`custom_personality` json,
	`custom_tools` json,
	`custom_workflows` json,
	`knowledge_base` json,
	`is_active` boolean NOT NULL DEFAULT true,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_agents_id` PRIMARY KEY(`id`)
);
