/*
  Warnings:

  - A unique constraint covering the columns `[user_id,device_id]` on the table `user_sessions` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `device_id` to the `user_sessions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `user_sessions` ADD COLUMN `device_id` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `user_sessions_user_id_device_id_key` ON `user_sessions`(`user_id`, `device_id`);
