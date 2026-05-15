-- DropForeignKey
ALTER TABLE `payments` DROP FOREIGN KEY `payments_client_id_fkey`;

-- DropIndex
DROP INDEX `payments_client_id_program_id_key` ON `payments`;

-- AddForeignKey
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_client_id_fkey`
  FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`)
  ON DELETE SET NULL ON UPDATE CASCADE;

-- DropForeignKey
ALTER TABLE `client_program_progress`
  DROP FOREIGN KEY `client_program_progress_client_id_fkey`;

-- AddForeignKey
ALTER TABLE `client_program_progress` ADD CONSTRAINT `client_program_progress_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
