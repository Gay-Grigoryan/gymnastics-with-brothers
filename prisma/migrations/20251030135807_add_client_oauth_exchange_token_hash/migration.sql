-- AlterTable
ALTER TABLE `clients` ADD COLUMN `oauth_exchange_token_hash` CHAR(64) NULL;

-- AddForeignKey
ALTER TABLE `user_sessions` ADD CONSTRAINT `user_session_user_id` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
