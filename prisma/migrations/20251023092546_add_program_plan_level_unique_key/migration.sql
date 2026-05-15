/*
  Warnings:

  - A unique constraint covering the columns `[program_id,level]` on the table `program_plans` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `program_plans_program_id_level_key` ON `program_plans`(`program_id`, `level`);
