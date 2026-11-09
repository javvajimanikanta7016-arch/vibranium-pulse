const DEFAULT_API_URL = "http://10.37.165.189:5000";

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

  if (!Array.isArray(data.messages)) {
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
        message as Record<string, unknown>;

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

export type JarvisNote = {
  id?: number | string;
  title?: string;
  body?: string;
  text?: string;
};

export async function getNotes(): Promise<JarvisNote[]> {
  const response = await fetch(
    `${getBaseUrl()}/notes`,
  );

  if (!response.ok) {
    throw new Error("Failed to load notes.");
  }

  const data = await response.json();

  return data.notes ?? [];
}

export async function addNote(
  text: string,
): Promise<void> {
  const response = await fetch(
    `${getBaseUrl()}/notes`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Failed to save note.");
  }
}

export async function getMemory() {
  const response = await fetch(`${getBaseUrl()}/memory`);

  if (!response.ok) {
    throw new Error("Failed to fetch memory");
  }

  return response.json();
}

export async function getGoals() {
  const response = await fetch(`${getBaseUrl()}/goals`);

  if (!response.ok) {
    throw new Error("Failed to fetch goals");
  }

  return response.json();
}

export async function getLearning() {
  const response = await fetch(`${getBaseUrl()}/learning`);

  if (!response.ok) {
    throw new Error("Failed to fetch learning data");
  }

  return response.json();
}

export interface JarvisTask {
  id: number;
  action: string;
  target: string;
  status: string;
  type: string;
  depends_on: number[];
  result: string | null;
}

export async function generatePlan(
  action: string,
  target: string
): Promise<JarvisTask[]> {
  const response = await fetch(`${getBaseUrl()}/planning`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      action,
      target,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate plan");
  }

  return response.json();
}