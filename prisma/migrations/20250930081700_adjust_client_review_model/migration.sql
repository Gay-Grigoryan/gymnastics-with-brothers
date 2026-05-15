/*
  Warnings:

  - You are about to drop the column `fullname` on the `client_reviews` table. All the data in the column will be lost.
  - Added the required column `display_order` to the `client_reviews` table without a default value. This is not possible if the table is not empty.
  - Added the required column `reviewer_fullname` to the `client_reviews` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `client_reviews` DROP COLUMN `fullname`,
    ADD COLUMN `display_order` INTEGER NOT NULL,
    ADD COLUMN `reviewer_fullname` VARCHAR(64) NOT NULL;
