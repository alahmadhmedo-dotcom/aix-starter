
export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) {
      throw new Error("AI binding AI is missing");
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
            content: "You are AIX, a helpful multilingual AI assistant. Always provide a clear final answer in the user's language. Do not output internal reasoning."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        chat_template_kwargs: {
          enable_thinking: false
        },
        max_completion_tokens: 1024,
        temperature: 0.7
      }
    );

    const message = result?.choices?.[0]?.message;
    const answer =
      (typeof message?.content === "string" ? message.content : "") ||
      (typeof result?.response === "string" ? result.response : "");

    if (!answer.trim()) {
      return Response.json(
        {
          error: "Empty AI response",
          details: JSON.stringify({
            finish_reason: result?.choices?.[0]?.finish_reason,
            usage: result?.usage
          })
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
