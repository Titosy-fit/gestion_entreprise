import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { Resend } from "resend";
import crypto from "crypto";

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, matricule, email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email et mot de passe requis" },
        { status: 400 }
      );
    }

    // Générer un token unique
    const token = crypto.randomBytes(32).toString("hex");

    // Sauvegarder en attente (table PendingUser)
    await prisma.pendingUser.create({
      data: { name, matricule, email, password, token },
    });

    // Envoyer mail de validation
    const validationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/validate?token=${token}`;

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "tosytyt@gmail.com",
      subject: "Valide ton inscription ✅",
      html: `<p>Bonjour ${name},</p>
             <p>Bonjour Nouvelle Inscription. Clique sur le lien ci-dessous pour valider l'inscription :</p>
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
