/*
  Warnings:

  - You are about to drop the column `discount_value` on the `discount_codes` table. All the data in the column will be lost.
  - You are about to drop the column `applied_discount_value` on the `payments` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `discount_codes` DROP COLUMN `discount_value`,
    ADD COLUMN `discount_amount` DECIMAL(12, 0) NULL,
    ADD COLUMN `discount_percentage` DECIMAL(5, 2) NULL;

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `applied_discount_value`,
    ADD COLUMN `applied_discount_amount` DECIMAL(12, 2) NULL,
    ADD COLUMN `applied_discount_percentage` DECIMAL(5, 2) NULL;
