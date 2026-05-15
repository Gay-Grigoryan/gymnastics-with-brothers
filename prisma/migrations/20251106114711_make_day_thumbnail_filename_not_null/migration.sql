/*
  Warnings:

  - Made the column `thumbnail_filename` on table `days` required. This step will fail if there are existing NULL values in that column.
  - Made the column `code` on table `discount_codes` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `days` MODIFY `thumbnail_filename` VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE `discount_codes` MODIFY `code` VARCHAR(32) NOT NULL;
