/*
  Warnings:

  - A unique constraint covering the columns `[payment_id]` on the table `payments_for_plans` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `payments_for_plans_payment_id_key` ON `payments_for_plans`(`payment_id`);
