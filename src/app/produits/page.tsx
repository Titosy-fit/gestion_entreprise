import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET all projects
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      include: { tasks: true },
      orderBy: { dateCreation: "desc" },
    });
    return NextResponse.json(projects);
  } catch (error) {
    console.error("GET /projects error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST create project
export async function POST(req: Request) {
  try {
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
  } catch (error) {
    console.error("POST /projects error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
