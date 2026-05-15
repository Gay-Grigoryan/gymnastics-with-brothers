-- CreateTable
CREATE TABLE `client_reviews` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fullname` VARCHAR(64) NOT NULL,
    `videoS3Key` VARCHAR(255) NULL,
    `avatarS3Key` VARCHAR(255) NULL,
    `review` TEXT NULL,
    `rating` INTEGER NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
