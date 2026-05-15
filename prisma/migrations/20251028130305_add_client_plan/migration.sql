/*
  Warnings:

  - You are about to drop the column `program_plan_id` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `purchaser_id` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the `program_plan_upgrade_rules` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `program_plans` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `purchasers` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `courses` DROP FOREIGN KEY `courses_required_plan_id_fkey`;

-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_program_plan_id_fkey`;

-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_purchaser_id_fkey`;

-- DropForeignKey
ALTER TABLE `program_plan_upgrade_rules` DROP FOREIGN KEY `program_plan_upgrade_rules_source_plan_id_fkey`;

-- DropForeignKey
ALTER TABLE `program_plan_upgrade_rules` DROP FOREIGN KEY `program_plan_upgrade_rules_target_plan_id_fkey`;

-- DropForeignKey
ALTER TABLE `program_plans` DROP FOREIGN KEY `program_plans_program_id_fkey`;

-- DropIndex
DROP INDEX `courses_required_plan_id_fkey` ON `courses`;

-- DropIndex
DROP INDEX `payments_program_plan_id_fkey` ON `payments`;

-- DropIndex
DROP INDEX `payments_purchaser_id_fkey` ON `payments`;

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `program_plan_id`,
    DROP COLUMN `purchaser_id`,
    ADD COLUMN `plan_id` VARCHAR(191) NULL;

-- DropTable
DROP TABLE `program_plan_upgrade_rules`;

-- DropTable
DROP TABLE `program_plans`;

-- DropTable
DROP TABLE `purchasers`;

-- CreateTable
CREATE TABLE `client_plans` (
    `id` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `plan_id` VARCHAR(191) NOT NULL,
    `payment_id` VARCHAR(191) NULL,

    UNIQUE INDEX `client_plans_client_id_key`(`client_id`),
    UNIQUE INDEX `client_plans_payment_id_key`(`payment_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `plans` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(64) NOT NULL,
    `original_price` INTEGER NOT NULL,
    `current_price` INTEGER NOT NULL,
    `is_most_popular` BOOLEAN NOT NULL DEFAULT false,
    `spots_limit` INTEGER NULL,
    `level` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `plans_level_key`(`level`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `plan_upgrade_rules` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `upgrade_discount_amount` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `target_plan_id` VARCHAR(191) NOT NULL,
    `source_plan_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `plan_upgrade_rules_source_plan_id_target_plan_id_key`(`source_plan_id`, `target_plan_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `client_plans` ADD CONSTRAINT `client_plans_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_plans` ADD CONSTRAINT `client_plans_plan_id_fkey` FOREIGN KEY (`plan_id`) REFERENCES `plans`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_plans` ADD CONSTRAINT `client_plans_payment_id_fkey` FOREIGN KEY (`payment_id`) REFERENCES `payments`(`stripe_session_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `courses` ADD CONSTRAINT `courses_required_plan_id_fkey` FOREIGN KEY (`required_plan_id`) REFERENCES `plans`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_plan_id_fkey` FOREIGN KEY (`plan_id`) REFERENCES `plans`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `plan_upgrade_rules` ADD CONSTRAINT `plan_upgrade_rules_source_plan_id_fkey` FOREIGN KEY (`source_plan_id`) REFERENCES `plans`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `plan_upgrade_rules` ADD CONSTRAINT `plan_upgrade_rules_target_plan_id_fkey` FOREIGN KEY (`target_plan_id`) REFERENCES `plans`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
