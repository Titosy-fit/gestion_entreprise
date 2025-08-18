import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Fonction POST = quand ton formulaire envoie des données
export async function POST(req: Request) {
  try {
    // 1. Récupération des données envoyées par le formulaire
    const body = await req.json();
    const { name, matricule, email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email et mot de passe requis" },
        { status: 400 }
      );
    }

    // 2. Insertion dans la base de données (table User)
    const user = await prisma.user.create({
      data: {
        name,
        matricule,
        email,
        password, // ⚠️ plus tard on hash le mot de passe !
      },
    });

    // 3. Retour au frontend
    return NextResponse.json(
      { message: "Utilisateur créé avec succès ✅", user },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Erreur API /login:", error);
    return NextResponse.json(
      { error: "Erreur serveur", details: error.message },
      { status: 500 }
    );
  }
}
