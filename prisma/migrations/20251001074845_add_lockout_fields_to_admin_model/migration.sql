/*
  Warnings:

  - Added the required column `failedLoginAttempts` to the `admins` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `admins` ADD COLUMN `failedLoginAttempts` INTEGER NOT NULL,
    ADD COLUMN `isLocked` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `lockoutUntil` DATETIME(3) NULL;
