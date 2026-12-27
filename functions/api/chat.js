export async function onRequestPost({ request, env }) {
  try {
    const { messages } = await request.json();

    if (!Array.isArray(messages)) {
      return Response.json(
        { error: "Invalid messages" },
        { status: 400 }
      );
    }

    const result = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      {
        messages: messages.slice(-20)
      }
    );

    return Response.json({
      reply: result.response
    });

  } catch (error) {
    return Response.json(
      {
        error: "AI request failed",
        details: error.message
      },
      { status: 500 }
    );
  }
}
