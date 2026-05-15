-- DropForeignKey
ALTER TABLE `exercise_group_exercise_relations`
DROP FOREIGN KEY `exercise_group_exercise_relations_group_id_fkey`;

-- DropIndex
DROP INDEX `exercise_group_exercise_relations_group_id_exercise_id_key`
ON `exercise_group_exercise_relations`;

-- AddForeignKey
ALTER TABLE `exercise_group_exercise_relations`
ADD CONSTRAINT `exercise_group_exercise_relations_group_id_fkey`
FOREIGN KEY (`group_id`) REFERENCES `exercise_groups`(`id`)
ON DELETE CASCADE ON UPDATE CASCADE;

