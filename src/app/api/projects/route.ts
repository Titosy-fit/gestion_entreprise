import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET all projects
export async function GET() {
  const projects = await prisma.project.findMany({
    include: { tasks: true },
    orderBy: { dateCreation: "desc" },
  });
  return NextResponse.json(projects);
}

// POST create project
export async function POST(req: Request) {
  const data = await req.json();
  const project = await prisma.project.create({
    data: {
      titre: data.titre,
      description: data.description,
      dateEcheance: new Date(data.dateEcheance),
      statut: data.statut,
    },
  });
  return NextResponse.json(project);
}
