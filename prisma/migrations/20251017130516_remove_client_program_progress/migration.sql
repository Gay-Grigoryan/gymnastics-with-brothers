/*
  Warnings:

  - You are about to drop the `client_program_progress` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `course_progress` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `client_program_progress` DROP FOREIGN KEY `client_program_progress_client_id_fkey`;

-- DropForeignKey
ALTER TABLE `client_program_progress` DROP FOREIGN KEY `client_program_progress_program_id_fkey`;

-- DropForeignKey
ALTER TABLE `course_progress` DROP FOREIGN KEY `course_progress_client_id_fkey`;

-- DropForeignKey
ALTER TABLE `course_progress` DROP FOREIGN KEY `course_progress_course_id_fkey`;

-- DropTable
DROP TABLE `client_program_progress`;

-- DropTable
DROP TABLE `course_progress`;

-- CreateTable
CREATE TABLE `client_course_progress` (
    `id` VARCHAR(191) NOT NULL,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `client_id` VARCHAR(191) NOT NULL,
    `course_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `client_course_progress_client_id_course_id_key`(`client_id`, `course_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `client_course_progress` ADD CONSTRAINT `client_course_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `client_course_progress` ADD CONSTRAINT `client_course_progress_course_id_fkey` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
