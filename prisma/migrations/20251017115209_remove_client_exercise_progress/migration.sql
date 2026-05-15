/*
  Warnings:

  - You are about to drop the `client_exercise_progress` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `client_exercise_progress` DROP FOREIGN KEY `client_exercise_progress_client_id_fkey`;

-- DropForeignKey
ALTER TABLE `client_exercise_progress` DROP FOREIGN KEY `client_exercise_progress_exercise_id_fkey`;

-- DropTable
DROP TABLE `client_exercise_progress`;
