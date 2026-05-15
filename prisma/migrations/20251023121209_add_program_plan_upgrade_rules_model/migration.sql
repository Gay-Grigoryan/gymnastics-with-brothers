-- CreateTable
CREATE TABLE `program_plan_upgrade_rules` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `upgrade_discount_amount` DECIMAL(10, 2) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `target_plan_id` VARCHAR(191) NOT NULL,
    `source_plan_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `program_plan_upgrade_rules_source_plan_id_target_plan_id_key`(`source_plan_id`, `target_plan_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `program_plan_upgrade_rules` ADD CONSTRAINT `program_plan_upgrade_rules_source_plan_id_fkey` FOREIGN KEY (`source_plan_id`) REFERENCES `program_plans`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `program_plan_upgrade_rules` ADD CONSTRAINT `program_plan_upgrade_rules_target_plan_id_fkey` FOREIGN KEY (`target_plan_id`) REFERENCES `program_plans`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
