/*
  Warnings:

  - The primary key for the `discount_codes` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `discount` on the `discount_codes` table. All the data in the column will be lost.
  - You are about to drop the column `discount` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `programs` table. All the data in the column will be lost.
  - You are about to alter the column `title` on the `programs` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(64)`.
  - A unique constraint covering the columns `[title]` on the table `programs` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `discount_percentage` to the `discount_codes` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_purchaser_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_sessions` DROP FOREIGN KEY `user_sessions_user_id_fkey`;

-- DropIndex
DROP INDEX `payments_purchaser_id_key` ON `payments`;

-- DropIndex
DROP INDEX `programs_name_key` ON `programs`;

-- AlterTable
ALTER TABLE `discount_codes` DROP PRIMARY KEY,
    DROP COLUMN `discount`,
    ADD COLUMN `discount_percentage` DECIMAL(5, 2) NOT NULL,
    MODIFY `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `discount`,
    ADD COLUMN `discount_percentage` DECIMAL(5, 2) NULL;

-- AlterTable
ALTER TABLE `programs` DROP COLUMN `name`,
    MODIFY `title` VARCHAR(64) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `programs_title_key` ON `programs`(`title`);

-- AddForeignKey
ALTER TABLE `user_sessions` ADD CONSTRAINT `user_session_user_id` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_purchaser_id_fkey` FOREIGN KEY (`purchaser_id`) REFERENCES `purchasers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
