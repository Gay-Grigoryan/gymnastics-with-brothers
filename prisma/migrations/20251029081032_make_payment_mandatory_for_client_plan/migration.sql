/*
  Warnings:

  - Made the column `payment_id` on table `client_plans` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `client_plans` DROP FOREIGN KEY `client_plans_payment_id_fkey`;

-- AlterTable
ALTER TABLE `client_plans` MODIFY `payment_id` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `client_plans` ADD CONSTRAINT `client_plans_payment_id_fkey` FOREIGN KEY (`payment_id`) REFERENCES `payments`(`stripe_session_id`) ON DELETE CASCADE ON UPDATE CASCADE;
