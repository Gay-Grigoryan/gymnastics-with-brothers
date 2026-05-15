/*
  Warnings:

  - You are about to drop the column `exercise_group_id` on the `exercises` table. All the data in the column will be lost.
  - You are about to drop the column `exercise_id` on the `videos` table. All the data in the column will be lost.
  - Added the required column `video_id` to the `exercises` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `videos` DROP FOREIGN KEY `videos_exercise_id_fkey`;

-- DropIndex
DROP INDEX `videos_exercise_id_key` ON `videos`;

-- AlterTable
ALTER TABLE `exercises` DROP COLUMN `exercise_group_id`,
    ADD COLUMN `video_id` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `videos` DROP COLUMN `exercise_id`;

-- AddForeignKey
ALTER TABLE `exercises` ADD CONSTRAINT `exercises_video_id_fkey` FOREIGN KEY (`video_id`) REFERENCES `videos`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
