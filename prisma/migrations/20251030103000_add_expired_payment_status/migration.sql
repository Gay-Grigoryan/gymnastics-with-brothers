-- AlterTable
ALTER TABLE `payments` MODIFY `status` ENUM('pending', 'completed', 'expired', 'cancelled') NOT NULL DEFAULT 'pending';
