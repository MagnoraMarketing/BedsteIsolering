-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "bookingStart" TIMESTAMP(3),
ADD COLUMN     "bookingStatus" TEXT,
ADD COLUMN     "bookingUid" TEXT,
ADD COLUMN     "energyLabel" JSONB;

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "body" TEXT,
    "city" TEXT NOT NULL,
    "areaSlug" TEXT,
    "houseType" TEXT,
    "yearBuilt" INTEGER,
    "services" TEXT[],
    "wallAreaM2" INTEGER,
    "atticAreaM2" INTEGER,
    "insulationMm" INTEGER,
    "material" TEXT,
    "durationText" TEXT,
    "priceText" TEXT,
    "savingsText" TEXT,
    "energyBefore" TEXT,
    "energyAfter" TEXT,
    "quote" TEXT,
    "quoteAuthor" TEXT,
    "images" JSONB,
    "completedAt" TIMESTAMP(3),
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "customerConsent" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");

-- CreateIndex
CREATE INDEX "Project_published_completedAt_idx" ON "Project"("published", "completedAt");

-- CreateIndex
CREATE INDEX "Lead_bookingUid_idx" ON "Lead"("bookingUid");
