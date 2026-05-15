/*
  Warnings:

  - The values [fixed_amount] on the enum `discount_codes_discount_type` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `discount_codes` MODIFY `discount_type` ENUM('percentage', 'fixedAmount') NOT NULL DEFAULT 'percentage';
