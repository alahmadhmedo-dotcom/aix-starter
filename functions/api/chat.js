
export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) {
      throw new Error("Workers AI binding is missing");
    }

    const body = await request.json();
    const prompt = String(body.prompt || "").trim();

    if (!prompt) {
      return Response.json(
        { error: "Please enter a message" },
        { status: 400 }
      );
    }

    if (prompt.length > 4000) {
      return Response.json(
        { error: "Message is too long" },
        { status: 400 }
      );
    }

    const result = await env.AI.run(
      "@cf/google/gemma-4-26b-a4b-it",
      {
        messages: [
          {
            role: "system",
            content:
              "You are AIX, a helpful multilingual AI assistant. Answer naturally, accurately and clearly in the user's language. Help with general questions, writing, programming and translation."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 512,
        temperature: 0.7
      }
    );

    const answer =
      result?.choices?.[0]?.message?.content ??
      result?.response ??
      result?.output_text ??
      null;

    if (!answer) {
      return Response.json(
        {
          error: "The AI returned an empty response",
          details: JSON.stringify(result)
        },
        { status: 502 }
      );
    }

    return Response.json({ answer });

  } catch (error) {
    return Response.json(
      {
        error: "AI request failed",
        details: error.message || String(error)
      },
      { status: 500 }
    );
  }
}
