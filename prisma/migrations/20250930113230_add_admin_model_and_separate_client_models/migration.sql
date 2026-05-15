/*
  Warnings:

  - You are about to drop the column `user_id` on the `accounts` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the `client_reviews` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_day_progress` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_exercise_group_progress` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_exercise_progress` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_program_progress` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_week_progress` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `client_id` to the `accounts` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `accounts` DROP FOREIGN KEY `accounts_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_day_progress` DROP FOREIGN KEY `user_day_progress_day_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_day_progress` DROP FOREIGN KEY `user_day_progress_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_exercise_group_progress` DROP FOREIGN KEY `user_exercise_group_progress_group_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_exercise_group_progress` DROP FOREIGN KEY `user_exercise_group_progress_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_exercise_progress` DROP FOREIGN KEY `user_exercise_progress_exercise_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_exercise_progress` DROP FOREIGN KEY `user_exercise_progress_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_program_progress` DROP FOREIGN KEY `user_program_progress_program_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_program_progress` DROP FOREIGN KEY `user_program_progress_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_week_progress` DROP FOREIGN KEY `user_week_progress_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_week_progress` DROP FOREIGN KEY `user_week_progress_week_id_fkey`;

-- DropIndex
DROP INDEX `accounts_user_id_fkey` ON `accounts`;

-- DropIndex
DROP INDEX `payments_user_id_fkey` ON `payments`;

-- AlterTable
ALTER TABLE `accounts` DROP COLUMN `user_id`,
    ADD COLUMN `client_id` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `user_id`,
    ADD COLUMN `client_id` VARCHAR(191) NULL;

-- DropTable
DROP TABLE `client_reviews`;

-- DropTable
DROP TABLE `user_day_progress`;

-- DropTable
DROP TABLE `user_exercise_group_progress`;

-- DropTable
DROP TABLE `user_exercise_progress`;

-- DropTable
DROP TABLE `user_program_progress`;

-- DropTable
DROP TABLE `user_week_progress`;

-- CreateTable
CREATE TABLE `admins` (
    `id` VARCHAR(191) NOT NULL,
    `password_hash` CHAR(60) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `clients` (
    `id` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `customer_reviews` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `reviewer_fullname` VARCHAR(64) NOT NULL,
    `type` ENUM('video', 'text') NOT NULL,
    `videoS3Key` VARCHAR(255) NULL,
    `avatarS3Key` VARCHAR(255) NULL,
    `body` TEXT NULL,
    `rating` INTEGER NULL,
    `display_order` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `client_day_progress` (
    `id` VARCHAR(191) NOT NULL,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `day_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `client_day_progress_client_id_day_id_key`(`client_id`, `day_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `client_exercise_progress` (
    `id` VARCHAR(191) NOT NULL,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `exercise_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `client_exercise_progress_client_id_exercise_id_key`(`client_id`, `exercise_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `client_exercise_group_progress` (
    `id` VARCHAR(191) NOT NULL,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `group_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `client_exercise_group_progress_client_id_group_id_key`(`client_id`, `group_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `client_program_progress` (
    `id` VARCHAR(191) NOT NULL,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `program_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `client_program_progress_client_id_program_id_key`(`client_id`, `program_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `client_week_progress` (
    `id` VARCHAR(191) NOT NULL,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `week_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `client_week_progress_client_id_week_id_key`(`client_id`, `week_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `accounts` ADD CONSTRAINT `accounts_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `admins` ADD CONSTRAINT `admins_id_fkey` FOREIGN KEY (`id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `clients` ADD CONSTRAINT `clients_id_fkey` FOREIGN KEY (`id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_day_progress` ADD CONSTRAINT `client_day_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_day_progress` ADD CONSTRAINT `client_day_progress_day_id_fkey` FOREIGN KEY (`day_id`) REFERENCES `days`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_exercise_progress` ADD CONSTRAINT `client_exercise_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_exercise_progress` ADD CONSTRAINT `client_exercise_progress_exercise_id_fkey` FOREIGN KEY (`exercise_id`) REFERENCES `exercises`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_exercise_group_progress` ADD CONSTRAINT `client_exercise_group_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_exercise_group_progress` ADD CONSTRAINT `client_exercise_group_progress_group_id_fkey` FOREIGN KEY (`group_id`) REFERENCES `exercise_groups`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_program_progress` ADD CONSTRAINT `client_program_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_program_progress` ADD CONSTRAINT `client_program_progress_program_id_fkey` FOREIGN KEY (`program_id`) REFERENCES `programs`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_week_progress` ADD CONSTRAINT `client_week_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_week_progress` ADD CONSTRAINT `client_week_progress_week_id_fkey` FOREIGN KEY (`week_id`) REFERENCES `weeks`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
