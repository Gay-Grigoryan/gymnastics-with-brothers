/*
  Warnings:

  - You are about to drop the column `numeric_order` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `scheme` on the `exercises` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `exercises` DROP FOREIGN KEY `exercises_exercise_group_id_fkey`;

-- DropIndex
DROP INDEX `exercises_exercise_group_id_fkey` ON `exercises`;

-- AlterTable
ALTER TABLE `exercises` DROP COLUMN `numeric_order`,
    DROP COLUMN `scheme`;

-- CreateTable
CREATE TABLE `exercise_group_exercise_relations` (
    `id` VARCHAR(191) NOT NULL,
    `numeric_order` INTEGER NOT NULL,
    `scheme` VARCHAR(64) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `group_id` VARCHAR(191) NOT NULL,
    `exercise_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `exercise_group_exercise_relations_group_id_exercise_id_key`(`group_id`, `exercise_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `exercise_group_exercise_relations` ADD CONSTRAINT `exercise_group_exercise_relations_group_id_fkey` FOREIGN KEY (`group_id`) REFERENCES `exercise_groups`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `exercise_group_exercise_relations` ADD CONSTRAINT `exercise_group_exercise_relations_exercise_id_fkey` FOREIGN KEY (`exercise_id`) REFERENCES `exercises`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
