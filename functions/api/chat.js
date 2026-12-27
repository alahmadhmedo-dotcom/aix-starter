export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const prompt = String(body.prompt || "").trim().slice(0, 4000);

    if (!prompt) {
      return Response.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const result = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      {
        messages: [
          {
            role: "system",
            content: "You are AIX, a helpful multilingual AI assistant. Answer clearly in the user's language."
          },
          {
            role: "user",
            content: prompt
          }
        ]
      }
    );

    return Response.json({
      answer: result.response || "No response returned."
    });

  } catch (error) {
    return Response.json({
      error: "AI request failed",
      details: error.message
    }, { status: 500 });
  }
}
