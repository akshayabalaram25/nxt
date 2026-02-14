-- CreateTable
CREATE TABLE "FlashSale" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "discountText" TEXT NOT NULL,
    "targetDate" DATETIME NOT NULL,
    "imageUrl" TEXT,
    "link" TEXT NOT NULL DEFAULT '/shop',
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
