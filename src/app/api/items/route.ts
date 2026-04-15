import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/items
export async function GET() {
  try {
    const items = await prisma.item.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(items); // => [] si vide
  } catch (error) {
    console.error("Erreur GET /api/items:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST /api/items
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.nom || !body.categorie || !body.type || !body.prix) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }

    const newItem = await prisma.item.create({
      data: {
        nom: body.nom,
        categorie: body.categorie,
        type: body.type,
        prix: body.prix,
        image: body.image ?? "/default.png",
      },
    });

    return NextResponse.json(newItem);
  } catch (error) {
    console.error("Erreur POST /api/items:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
