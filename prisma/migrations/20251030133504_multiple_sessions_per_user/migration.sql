-- DropForeignKey
ALTER TABLE `user_sessions` DROP FOREIGN KEY `user_session_user_id`;

-- DropIndex
DROP INDEX `user_sessions_user_id_key` ON `user_sessions`;
