-- CreateEnum
CREATE TYPE "public"."ProjectStatus" AS ENUM ('EN_COURS', 'TERMINE', 'EN_PAUSE', 'REJETE');

-- CreateEnum
CREATE TYPE "public"."TaskStatus" AS ENUM ('A_FAIRE', 'EN_COURS', 'EN_PAUSE', 'TERMINE');

-- CreateTable
CREATE TABLE "public"."Project" (
    "id" TEXT NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "dateCreation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dateEcheance" TIMESTAMP(3) NOT NULL,
    "statut" "public"."ProjectStatus" NOT NULL DEFAULT 'EN_COURS',

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Task" (
    "id" TEXT NOT NULL,
    "titre" TEXT NOT NULL,
    "assigne" TEXT NOT NULL,
    "statut" "public"."TaskStatus" NOT NULL DEFAULT 'A_FAIRE',
    "projectId" TEXT NOT NULL,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Task" ADD CONSTRAINT "Task_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "public"."Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
