/*
  Warnings:

  - You are about to drop the column `plan_id` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `plan_price` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `quantity` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `total_amount` on the `payments` table. All the data in the column will be lost.
  - Added the required column `amount` to the `payments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `purchaser_name` to the `payments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `purchaser_phone` to the `payments` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_discount_code_id_fkey`;

-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_plan_id_fkey`;

-- DropIndex
DROP INDEX `payments_discount_code_id_fkey` ON `payments`;

-- DropIndex
DROP INDEX `payments_plan_id_fkey` ON `payments`;

-- AlterTable
ALTER TABLE `discount_codes` ADD COLUMN `usage_count` INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `plan_id`,
    DROP COLUMN `plan_price`,
    DROP COLUMN `quantity`,
    DROP COLUMN `total_amount`,
    ADD COLUMN `amount` INTEGER NOT NULL,
    ADD COLUMN `discount_info` VARCHAR(64) NULL,
    ADD COLUMN `purchaser_dob` DATE NULL,
    ADD COLUMN `purchaser_name` VARCHAR(64) NOT NULL,
    ADD COLUMN `purchaser_phone` VARCHAR(32) NOT NULL;

-- CreateTable
CREATE TABLE `payments_for_plans` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `payment_id` VARCHAR(191) NOT NULL,
    `plan_id` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `payments_client_id_status_idx` ON `payments`(`client_id`, `status`);

-- AddForeignKey
ALTER TABLE `payments_for_plans` ADD CONSTRAINT `payments_for_plans_payment_id_fkey` FOREIGN KEY (`payment_id`) REFERENCES `payments`(`stripe_session_id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments_for_plans` ADD CONSTRAINT `payments_for_plans_plan_id_fkey` FOREIGN KEY (`plan_id`) REFERENCES `plans`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
