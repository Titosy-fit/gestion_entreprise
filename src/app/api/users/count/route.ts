import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const count = await prisma.user.count();
    return NextResponse.json({ total: count });
  } catch (error) {
    console.error("Erreur récupération users:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
