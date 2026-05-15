/*
  Warnings:

  - You are about to drop the column `avatarS3Key` on the `customer_reviews` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `customer_reviews` DROP COLUMN `avatarS3Key`,
    ADD COLUMN `avatar_file_name` VARCHAR(255) NULL;
