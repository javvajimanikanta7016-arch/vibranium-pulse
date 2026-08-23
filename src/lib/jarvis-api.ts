const DEFAULT_API_URL = "http://127.0.0.1:5000";

type ChatResponse = { reply?: unknown };

export async function sendChatMessage(message: string): Promise<string> {
  const baseUrl = (import.meta.env["VITE_JARVIS_API_URL"] || DEFAULT_API_URL).replace(/\/$/, "");
  const response = await fetch(`${baseUrl}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error(`JARVIS link unavailable (${response.status})`);
  }

  const data = (await response.json()) as ChatResponse;
  if (typeof data.reply !== "string" || !data.reply.trim()) {
    throw new Error("JARVIS returned an invalid response");
  }
  return data.reply.trim();
}
