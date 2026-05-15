-- Step 1: Add new id column and method column to payments
ALTER TABLE `payments` ADD COLUMN `id` VARCHAR(36) NOT NULL DEFAULT '';
ALTER TABLE `payments` ADD COLUMN `method` ENUM('stripe', 'manual') NOT NULL DEFAULT 'stripe';

-- Step 2: Populate id with a UUID for every existing row
UPDATE `payments` SET `id` = UUID();

-- Step 3: Drop FK constraints that reference payments.stripe_session_id
ALTER TABLE `client_plans` DROP FOREIGN KEY `client_plans_payment_id_fkey`;
ALTER TABLE `payments_for_plans` DROP FOREIGN KEY `payments_for_plans_payment_id_fkey`;

-- Step 4: Point client_plans.payment_id to the new payments.id values
UPDATE `client_plans` cp
INNER JOIN `payments` p ON cp.`payment_id` = p.`stripe_session_id`
SET cp.`payment_id` = p.`id`;

-- Step 5: Point payments_for_plans.payment_id to the new payments.id values
UPDATE `payments_for_plans` pfp
INNER JOIN `payments` p ON pfp.`payment_id` = p.`stripe_session_id`
SET pfp.`payment_id` = p.`id`;

-- Step 6: Swap the primary key from stripe_session_id to id
ALTER TABLE `payments` DROP PRIMARY KEY;
ALTER TABLE `payments` ADD PRIMARY KEY (`id`);

-- Step 7: Make stripe_session_id nullable and add a unique index on it
ALTER TABLE `payments` MODIFY COLUMN `stripe_session_id` VARCHAR(255) NULL;
ALTER TABLE `payments` ADD UNIQUE INDEX `payments_stripe_session_id_key` (`stripe_session_id`);

-- Step 8: Re-add FK constraints now pointing to payments.id
ALTER TABLE `client_plans` ADD CONSTRAINT `client_plans_payment_id_fkey` FOREIGN KEY (`payment_id`) REFERENCES `payments`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `payments_for_plans` ADD CONSTRAINT `payments_for_plans_payment_id_fkey` FOREIGN KEY (`payment_id`) REFERENCES `payments`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
