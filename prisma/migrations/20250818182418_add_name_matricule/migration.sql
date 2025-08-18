-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "matricule" TEXT NOT NULL DEFAULT '0000',
ADD COLUMN     "name" TEXT NOT NULL DEFAULT 'Inconnu';
