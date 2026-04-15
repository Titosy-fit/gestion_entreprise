import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json(
        { error: "Token manquant" },
        { status: 400 }
      );
    }

    // Vérifier si l'utilisateur est dans pendingUser
    const pendingUser = await prisma.pendingUser.findUnique({
      where: { token },
    });

    if (!pendingUser) {
      return NextResponse.json(
        { error: "Lien invalide ou déjà utilisé" },
        { status: 400 }
      );
    }

    // Déplacer vers la table User avec tous les champs
    await prisma.user.create({
      data: {
        name: pendingUser.name,
        matricule: pendingUser.matricule,
        email: pendingUser.email,
        password: pendingUser.password, // ⚠️ Hasher en prod !
        emploi: pendingUser.emploi,
        phone: pendingUser.phone,
        age: pendingUser.age,
        sexe: pendingUser.sexe,
        situationMaritale: pendingUser.situationMaritale,
      },
    });

    // Supprimer de pendingUser
    await prisma.pendingUser.delete({
      where: { token },
    });

    return NextResponse.json(
      { message: "Compte validé avec succès 🎉" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Erreur API /validate:", error);
    return NextResponse.json(
      { error: "Erreur serveur", details: error.message },
      { status: 500 }
    );
  }
}
