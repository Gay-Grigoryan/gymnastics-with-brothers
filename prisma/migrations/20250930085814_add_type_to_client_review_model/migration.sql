/*
  Warnings:

  - The values [GOOGLE,FACEBOOK] on the enum `accounts_provider` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `review` on the `client_reviews` table. All the data in the column will be lost.
  - You are about to alter the column `status` on the `payments` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(1))` to `Enum(EnumId(2))`.
  - Added the required column `type` to the `client_reviews` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `accounts` MODIFY `provider` ENUM('google', 'facebook') NOT NULL;

-- AlterTable
ALTER TABLE `client_reviews` DROP COLUMN `review`,
    ADD COLUMN `body` TEXT NULL,
    ADD COLUMN `type` ENUM('video', 'text') NOT NULL;

-- AlterTable
ALTER TABLE `payments` MODIFY `status` ENUM('pending', 'completed', 'cancelled') NOT NULL DEFAULT 'pending';
