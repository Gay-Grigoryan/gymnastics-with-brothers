/*
  Warnings:

  - You are about to drop the column `numericOrder` on the `days` table. All the data in the column will be lost.
  - You are about to drop the column `discount_percentage` on the `discount_codes` table. All the data in the column will be lost.
  - You are about to drop the column `discount_code` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `discount_percentage` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `numericOrder` on the `weeks` table. All the data in the column will be lost.
  - Added the required column `numeric_order` to the `days` table without a default value. This is not possible if the table is not empty.
  - Added the required column `discount_value` to the `discount_codes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numeric_order` to the `weeks` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `days` DROP COLUMN `numericOrder`,
    ADD COLUMN `numeric_order` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `discount_codes` DROP COLUMN `discount_percentage`,
    ADD COLUMN `discount_type` ENUM('percentage', 'fixed_amount') NOT NULL DEFAULT 'percentage',
    ADD COLUMN `discount_value` DECIMAL(12, 2) NOT NULL,
    ADD COLUMN `is_active` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `starts_at` DATETIME(3) NULL,
    MODIFY `expires_at` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `discount_code`,
    DROP COLUMN `discount_percentage`,
    ADD COLUMN `applied_discount_code` VARCHAR(32) NULL,
    ADD COLUMN `applied_discount_type` ENUM('percentage', 'fixed_amount') NULL,
    ADD COLUMN `applied_discount_value` DECIMAL(12, 2) NULL;

-- AlterTable
ALTER TABLE `weeks` DROP COLUMN `numericOrder`,
    ADD COLUMN `numeric_order` INTEGER NOT NULL;
