import { createOpenAI } from "@ai-sdk/openai";
import { getErrorMessage } from "@ai-sdk/provider-utils";
import {
  convertToCoreMessages,
  streamText,
  type Message,
} from "ai";
import { PORTFOLIO_SYSTEM_PROMPT } from "@/lib/ai-config";
import { parseChatRequest } from "@/lib/chat-validation";
import { normalizeApiKey } from "@/lib/env";

export const runtime = "edge";

const JSON_HEADERS = { "Content-Type": "application/json" } as const;

function jsonError(message: string, status: number) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: JSON_HEADERS,
  });
}

export async function POST(req: Request) {
  const apiKey = normalizeApiKey(process.env.OPENAI_API_KEY);

  if (!apiKey) {
    return jsonError(
      "OPENAI_API_KEY is not configured. Add it to .env.local to enable the assistant.",
      503,
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError("Request body must be valid JSON", 400);
  }

  const parsed = parseChatRequest(body);
  if (!parsed.ok) {
    return jsonError(parsed.error, 400);
  }

  const openai = createOpenAI({ apiKey });

  try {
    const uiMessages = parsed.data.messages as Omit<Message, "id">[];
    const result = streamText({
      model: openai("gpt-4o-mini"),
      system: PORTFOLIO_SYSTEM_PROMPT,
      messages: convertToCoreMessages(uiMessages),
      temperature: 0.6,
      maxTokens: 600,
    });

    return result.toDataStreamResponse({
      getErrorMessage: (error) => getErrorMessage(error),
    });
  } catch (err) {
    return jsonError(getErrorMessage(err), 500);
  }
}
