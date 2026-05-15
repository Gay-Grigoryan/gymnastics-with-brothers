/*
  Warnings:

  - You are about to drop the column `original_price` on the `plans` table. All the data in the column will be lost.
  - You are about to drop the column `spots_limit` on the `plans` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `plans` DROP COLUMN `original_price`,
    DROP COLUMN `spots_limit`;
