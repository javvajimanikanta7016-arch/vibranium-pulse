const DEFAULT_API_URL = "http://127.0.0.1:5000";

type ChatResponse = {
  reply?: unknown;
};

type BackendChatMessage = {
  role: "user" | "assistant";
  text: string;
  time?: string;
};

type ChatHistoryResponse = {
  messages?: unknown;
};


// ==================================================
// API BASE URL
// ==================================================

function getBaseUrl(): string {
  return (
    import.meta.env["VITE_JARVIS_API_URL"] ||
    DEFAULT_API_URL
  ).replace(/\/$/, "");
}


// ==================================================
// SEND CHAT MESSAGE
// ==================================================

export async function sendChatMessage(
  message: string,
): Promise<string> {

  const response = await fetch(
    `${getBaseUrl()}/chat`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        message,
      }),
    },
  );


  if (!response.ok) {

    throw new Error(
      `JARVIS link unavailable (${response.status})`,
    );

  }


  const data =
    (await response.json()) as ChatResponse;


  if (
    typeof data.reply !== "string" ||
    !data.reply.trim()
  ) {

    throw new Error(
      "JARVIS returned an invalid response",
    );

  }


  return data.reply.trim();
}


// ==================================================
// LOAD CHAT HISTORY
// ==================================================

export async function getChatHistory(): Promise<
  BackendChatMessage[]
> {

  const response = await fetch(
    `${getBaseUrl()}/chat/history`,
    {
      method: "GET",

      cache: "no-store",
    },
  );


  if (!response.ok) {

    throw new Error(
      `Unable to load chat history (${response.status})`,
    );

  }


  const data =
    (await response.json()) as ChatHistoryResponse;


  if (
    !Array.isArray(data.messages)
  ) {

    throw new Error(
      "JARVIS returned invalid chat history",
    );

  }


  return data.messages.filter(
    (
      message,
    ): message is BackendChatMessage => {

      if (
        typeof message !== "object" ||
        message === null
      ) {

        return false;

      }


      const item =
        message as Record<
          string,
          unknown
        >;


      return (
        (
          item["role"] === "user" ||
          item["role"] === "assistant"
        ) &&
        typeof item["text"] === "string"
      );

    },
  );

}