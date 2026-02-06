/*
  Warnings:

  - You are about to drop the column `company` on the `customer_order` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `customer_order` table. All the data in the column will be lost.
  - You are about to drop the column `lastname` on the `customer_order` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `customer_order` DROP COLUMN `company`,
    DROP COLUMN `email`,
    DROP COLUMN `lastname`;
