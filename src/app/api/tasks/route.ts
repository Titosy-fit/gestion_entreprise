import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// POST create task
export async function POST(req: Request) {
  try {
    const data = await req.json();
    const task = await prisma.task.create({
      data: {
        titre: data.titre,
        assigne: data.assigne,
        statut: data.statut,
        projectId: data.projectId,
      },
    });
    return NextResponse.json(task);
  } catch (error) {
    console.error("POST /tasks error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
