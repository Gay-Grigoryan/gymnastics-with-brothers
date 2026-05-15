/*
  Warnings:

  - You are about to drop the column `blocked_program_id` on the `programs` table. All the data in the column will be lost.
  - You are about to drop the column `program_id` on the `weeks` table. All the data in the column will be lost.
  - Added the required column `course_id` to the `weeks` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `programs` DROP FOREIGN KEY `programs_blocked_program_id_fkey`;

-- DropForeignKey
ALTER TABLE `weeks` DROP FOREIGN KEY `weeks_program_id_fkey`;

-- DropIndex
DROP INDEX `programs_blocked_program_id_key` ON `programs`;

-- DropIndex
DROP INDEX `weeks_program_id_fkey` ON `weeks`;

-- AlterTable
ALTER TABLE `programs` DROP COLUMN `blocked_program_id`;

-- AlterTable
ALTER TABLE `weeks` DROP COLUMN `program_id`,
    ADD COLUMN `course_id` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `courses` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(64) NOT NULL,
    `blocking_course_id` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `courses_title_key`(`title`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `course_progress` (
    `id` VARCHAR(191) NOT NULL,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `course_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `course_progress_client_id_course_id_key`(`client_id`, `course_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `courses` ADD CONSTRAINT `courses_blocking_course_id_fkey` FOREIGN KEY (`blocking_course_id`) REFERENCES `courses`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course_progress` ADD CONSTRAINT `course_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `course_progress` ADD CONSTRAINT `course_progress_course_id_fkey` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `weeks` ADD CONSTRAINT `weeks_course_id_fkey` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
