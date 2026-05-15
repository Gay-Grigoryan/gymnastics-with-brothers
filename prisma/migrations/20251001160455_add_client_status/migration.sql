-- AlterTable
ALTER TABLE `clients` ADD COLUMN `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active';
