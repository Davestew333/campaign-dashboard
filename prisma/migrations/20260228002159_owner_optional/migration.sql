-- DropForeignKey
ALTER TABLE "Campaign" DROP CONSTRAINT "Campaign_ownerId_fkey";

-- AlterTable
ALTER TABLE "Campaign" ALTER COLUMN "ownerId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
