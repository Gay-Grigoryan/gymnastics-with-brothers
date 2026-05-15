/*
  Warnings:

  - A unique constraint covering the columns `[client_id,program_id]` on the table `payments` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX `purchasers_phone_key` ON `purchasers`;

-- CreateIndex
CREATE UNIQUE INDEX `payments_client_id_program_id_key` ON `payments`(`client_id`, `program_id`);
