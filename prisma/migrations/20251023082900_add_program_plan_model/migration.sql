/*
  Warnings:

  - You are about to drop the column `amount_in_cents` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `program_id` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `program_price` on the `payments` table. All the data in the column will be lost.
  - Added the required column `required_plan_id` to the `courses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `plan_price` to the `payments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_amount` to the `payments` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_program_id_fkey`;

-- DropIndex
DROP INDEX `payments_program_id_fkey` ON `payments`;

-- AlterTable
ALTER TABLE `courses` ADD COLUMN `required_plan_id` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `amount_in_cents`,
    DROP COLUMN `program_id`,
    DROP COLUMN `program_price`,
    ADD COLUMN `plan_price` DECIMAL(10, 2) NOT NULL,
    ADD COLUMN `program_plan_id` VARCHAR(191) NULL,
    ADD COLUMN `total_amount` DECIMAL(10, 2) NOT NULL;

-- CreateTable
CREATE TABLE `program_plans` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(64) NOT NULL,
    `original_price` DECIMAL(10, 2) NOT NULL,
    `current_price` DECIMAL(10, 2) NOT NULL,
    `is_most_popular` BOOLEAN NOT NULL DEFAULT false,
    `spots_limit` INTEGER NULL,
    `level` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `program_id` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `courses` ADD CONSTRAINT `courses_required_plan_id_fkey` FOREIGN KEY (`required_plan_id`) REFERENCES `program_plans`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_program_plan_id_fkey` FOREIGN KEY (`program_plan_id`) REFERENCES `program_plans`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `program_plans` ADD CONSTRAINT `program_plans_program_id_fkey` FOREIGN KEY (`program_id`) REFERENCES `programs`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
