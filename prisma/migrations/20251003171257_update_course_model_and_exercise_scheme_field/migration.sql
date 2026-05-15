/*
  Warnings:

  - You are about to alter the column `title` on the `days` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(64)`.
  - You are about to alter the column `title` on the `exercise_groups` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(64)`.
  - You are about to drop the column `reps_per_set` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `sets` on the `exercises` table. All the data in the column will be lost.
  - You are about to alter the column `title` on the `exercises` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(64)`.
  - Added the required column `program_id` to the `courses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `scheme` to the `exercises` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `courses` ADD COLUMN `program_id` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `days` MODIFY `title` VARCHAR(64) NOT NULL;

-- AlterTable
ALTER TABLE `exercise_groups` MODIFY `title` VARCHAR(64) NOT NULL;

-- AlterTable
ALTER TABLE `exercises` DROP COLUMN `reps_per_set`,
    DROP COLUMN `sets`,
    ADD COLUMN `scheme` VARCHAR(64) NOT NULL,
    MODIFY `title` VARCHAR(64) NOT NULL;

-- AddForeignKey
ALTER TABLE `courses` ADD CONSTRAINT `courses_program_id_fkey` FOREIGN KEY (`program_id`) REFERENCES `programs`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
