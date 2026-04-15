import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { Resend } from "resend";
import crypto from "crypto";

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, matricule, email, password, emploi, phone, age, sexe,  situationMaritale } = body;

    if (!email || !password || !name) {
      return NextResponse.json(
        { error: "Nom, Email et mot de passe requis" },
        { status: 400 }
      );
    }

    // Générer un token unique
    const token = crypto.randomBytes(32).toString("hex");

    // Sauvegarde dans PendingUser
    await prisma.pendingUser.create({
      data: {
        name,
        matricule,
        email,
        password,
        emploi,
        phone,
        age: parseInt(age),
        sexe,
        situationMaritale,
        token,
      },
    });

    // Lien de validation
    const validationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/validate?token=${token}`;

    // Envoi email
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "tosytyt@gmail.com", // ⚠️ tu peux mettre un email fixe pour test
      subject: "Valide ton inscription ✅",
      html: `<p>Bonjour ${name},</p>
             <p>Merci pour ton inscription. Clique sur le lien ci-dessous pour valider ton compte :</p>
             <a href="${validationUrl}">Valider mon compte</a>`,
    });

    return NextResponse.json(
      { message: "Email de validation envoyé ✅" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Erreur API /register:", error);
    return NextResponse.json(
      { error: "Erreur serveur", details: error.message },
      { status: 500 }
    );
  }
}
