import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { question } = await req.json();

    if (!question?.trim()) {
      return NextResponse.json({ answer: "Merci de poser une question." });
    }

    // --- Appel API DeepSeek ---
    const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content: "Tu es une IA spécialisée dans l'analyse des données de gestion d'entreprise. Réponds de façon claire et concise."
          },
          { role: "user", content: question }
        ],
      }),
    });

    // Récupération JSON
    const data = await res.json();
    console.log("Réponse DeepSeek brute:", data);

    // --- Gestion robuste de la réponse ---
    let answer = "Pas de réponse générée.";
    if (data.choices && data.choices[0]?.message?.content) {
      answer = data.choices[0].message.content;
    } else if (data.result) {
      answer = data.result;
    } else if (data.response) {
      answer = data.response;
    }

    return NextResponse.json({ answer });

  } catch (error) {
    console.error("Erreur IA:", error);
    return NextResponse.json({ answer: "Erreur serveur IA." }, { status: 500 });
  }
}
