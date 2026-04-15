-- AlterTable
ALTER TABLE "public"."PendingUser" ADD COLUMN     "age" INTEGER,
ADD COLUMN     "emploi" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "sexe" TEXT,
ADD COLUMN     "situationMaritale" TEXT;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "age" INTEGER,
ADD COLUMN     "emploi" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "sexe" TEXT,
ADD COLUMN     "situationMaritale" TEXT;
