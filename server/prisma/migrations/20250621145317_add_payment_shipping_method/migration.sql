-- AlterTable
ALTER TABLE `customer_order` ADD COLUMN `paymentMethod` VARCHAR(191) NULL,
    ADD COLUMN `shippingMethod` VARCHAR(191) NULL;
