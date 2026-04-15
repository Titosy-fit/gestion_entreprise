import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        emploi: true,
        age: true,
        photo: true, // <-- ajout
      },
    });
    return NextResponse.json(users);
  } catch (error) {
    console.error("Prisma Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}
