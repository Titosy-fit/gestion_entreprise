import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const nom = formData.get("nom") as string;
    const categorie = formData.get("categorie") as string;
    const type = formData.get("type") as string;
    const prix = formData.get("prix") as string;
    const file = formData.get("image") as File | null;

    let imagePath = "";

    if (file) {
      // Convertir le fichier en Buffer
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Nom unique du fichier
      const ext = path.extname(file.name) || "";
      const fileName = Date.now() + ext;
      const uploadDir = path.join(process.cwd(), "public/image_stock");

      // Crée le dossier s’il n’existe pas
      await mkdir(uploadDir, { recursive: true });

      // Sauvegarder le fichier
      await writeFile(path.join(uploadDir, fileName), buffer);

      imagePath = `/image_stock/${fileName}`;
    }

    const newItem = await prisma.item.create({
      data: {
        nom,
        categorie,
        type,
        prix,
        image: imagePath,
      },
    });

    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    console.error("Erreur API:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
