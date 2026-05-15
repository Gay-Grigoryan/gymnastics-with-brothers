/*
  Warnings:

  - Made the column `purchaser_dob` on table `payments` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `payments` MODIFY `purchaser_dob` DATE NOT NULL;
