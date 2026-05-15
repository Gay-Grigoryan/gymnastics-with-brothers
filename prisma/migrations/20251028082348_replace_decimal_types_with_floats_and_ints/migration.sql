/*
  Warnings:

  - You are about to alter the column `discount_amount` on the `discount_codes` table. The data in that column could be lost. The data in that column will be cast from `Decimal(12,0)` to `Int`.
  - You are about to alter the column `discount_percentage` on the `discount_codes` table. The data in that column could be lost. The data in that column will be cast from `Decimal(5,2)` to `Double`.
  - You are about to drop the column `applied_discount_amount` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `applied_discount_code` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `applied_discount_percentage` on the `payments` table. All the data in the column will be lost.
  - You are about to drop the column `applied_discount_type` on the `payments` table. All the data in the column will be lost.
  - You are about to alter the column `plan_price` on the `payments` table. The data in that column could be lost. The data in that column will be cast from `Decimal(12,0)` to `Int`.
  - You are about to alter the column `total_amount` on the `payments` table. The data in that column could be lost. The data in that column will be cast from `Decimal(12,0)` to `Int`.
  - You are about to alter the column `upgrade_discount_amount` on the `program_plan_upgrade_rules` table. The data in that column could be lost. The data in that column will be cast from `Decimal(12,0)` to `Int`.
  - You are about to alter the column `original_price` on the `program_plans` table. The data in that column could be lost. The data in that column will be cast from `Decimal(12,0)` to `Int`.
  - You are about to alter the column `current_price` on the `program_plans` table. The data in that column could be lost. The data in that column will be cast from `Decimal(12,0)` to `Int`.

*/
-- AlterTable
ALTER TABLE `discount_codes` MODIFY `discount_amount` INTEGER NULL,
    MODIFY `discount_percentage` DOUBLE NULL;

-- AlterTable
ALTER TABLE `payments` DROP COLUMN `applied_discount_amount`,
    DROP COLUMN `applied_discount_code`,
    DROP COLUMN `applied_discount_percentage`,
    DROP COLUMN `applied_discount_type`,
    MODIFY `plan_price` INTEGER NOT NULL,
    MODIFY `total_amount` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `program_plan_upgrade_rules` MODIFY `upgrade_discount_amount` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `program_plans` MODIFY `original_price` INTEGER NOT NULL,
    MODIFY `current_price` INTEGER NOT NULL;
