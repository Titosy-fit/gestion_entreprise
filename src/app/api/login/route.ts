// import { NextResponse } from "next/server";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// // Fonction POST = quand ton formulaire envoie des données
// export async function POST(req: Request) {
//   try {
//     // 1. Récupération des données envoyées par le formulaire
//     const body = await req.json();
//     const { name, matricule, email, password } = body;

//     if (!email || !password) {
//       return NextResponse.json(
//         { error: "Email et mot de passe requis" },
//         { status: 400 }
//       );
//     }

//     // 2. Insertion dans la base de données (table User)
//     const user = await prisma.user.create({
//       data: {
//         name,
//         matricule,
//         email,
//         password, // ⚠️ plus tard on hash le mot de passe !
//       },
//     });

//     // 3. Retour au frontend
//     return NextResponse.json(
//       { message: "Utilisateur créé avec succès ✅", user },
//       { status: 201 }
//     );
//   } catch (error: any) {
//     console.error("Erreur API /login:", error);
//     return NextResponse.json(
//       { error: "Erreur serveur", details: error.message },
//       { status: 500 }
//     );
//   }
// }
// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const { email, password } = body;

//     // Ici tu mets ton login check ou autre logique
//     if (email === "test@test.com" && password === "1234") {
//       return NextResponse.json({ message: "Connexion réussie ✅" }, { status: 200 });
//     }

//     return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
//   } catch (err: any) {
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// }
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Vérifier si l'utilisateur existe
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ error: "Utilisateur non trouvé ❌" }, { status: 401 });
    }

    // Vérifier le mot de passe (ici comparaison directe)
    if (user.password !== password) {
      return NextResponse.json({ error: "Mot de passe incorrect ❌" }, { status: 401 });
    }

    // Si OK → retour succès
    return NextResponse.json({ message: "Connexion réussie ✅", user });
  } catch (error) {
    console.error("Erreur connexion:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
