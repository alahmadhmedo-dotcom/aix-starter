// Optional Cloudflare Pages Function.
// Configure HF_API_TOKEN as a secret in Cloudflare Pages before enabling real AI.
// This example uses a Hugging Face Inference Provider model. Check provider/model
// availability and current pricing/quotas before deployment.
export async function onRequestPost({ request, env }) {
  if (!env.HF_API_TOKEN) {
    return Response.json({ error: "AI provider is not configured. Demo mode is active." }, { status: 503 });
  }
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  const prompt = String(body.prompt || "").slice(0, 4000);
  if (!prompt.trim()) return Response.json({ error: "Prompt is required" }, { status: 400 });

  const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${env.HF_API_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "system", content: "You are AIX, a helpful multilingual assistant. Be clear, safe, and honest." },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.6
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) return Response.json({ error: "AI provider request failed", details: typeof data.error === "string" ? data.error : JSON.stringify(data.error || data) }, { status: 502 });
  return Response.json({ answer: data.choices?.[0]?.message?.content || "No response returned." });
}
