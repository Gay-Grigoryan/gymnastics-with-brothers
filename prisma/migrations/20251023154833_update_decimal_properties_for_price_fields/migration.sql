/*
  Warnings:

  - You are about to alter the column `plan_price` on the `payments` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(12,0)`.
  - You are about to alter the column `total_amount` on the `payments` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(12,0)`.
  - You are about to alter the column `upgrade_discount_amount` on the `program_plan_upgrade_rules` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(12,0)`.
  - You are about to alter the column `original_price` on the `program_plans` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(12,0)`.
  - You are about to alter the column `current_price` on the `program_plans` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(12,0)`.

*/
-- AlterTable
ALTER TABLE `payments` MODIFY `plan_price` DECIMAL(12, 0) NOT NULL,
    MODIFY `total_amount` DECIMAL(12, 0) NOT NULL;

-- AlterTable
ALTER TABLE `program_plan_upgrade_rules` MODIFY `upgrade_discount_amount` DECIMAL(12, 0) NOT NULL;

-- AlterTable
ALTER TABLE `program_plans` MODIFY `original_price` DECIMAL(12, 0) NOT NULL,
    MODIFY `current_price` DECIMAL(12, 0) NOT NULL;
