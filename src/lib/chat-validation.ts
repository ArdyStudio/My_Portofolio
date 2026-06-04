import { z } from "zod";

const MAX_MESSAGES = 40;
const MAX_CONTENT_LENGTH = 4000;

const chatMessageSchema = z
  .object({
    role: z.enum(["user", "assistant", "system"]),
    content: z
      .union([z.string().max(MAX_CONTENT_LENGTH), z.array(z.unknown())])
      .optional(),
    parts: z.array(z.unknown()).optional(),
    id: z.string().optional(),
  })
  .passthrough();

export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(MAX_MESSAGES),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

function messageHasContent(message: ChatRequest["messages"][number]): boolean {
  if (typeof message.content === "string" && message.content.trim().length > 0) {
    return true;
  }
  if (Array.isArray(message.content) && message.content.length > 0) {
    return true;
  }
  if (Array.isArray(message.parts) && message.parts.length > 0) {
    return true;
  }
  return false;
}

export function parseChatRequest(body: unknown):
  | { ok: true; data: ChatRequest }
  | { ok: false; error: string } {
  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return {
      ok: false,
      error: issue?.message ?? "Invalid request body",
    };
  }

  if (!parsed.data.messages.some(messageHasContent)) {
    return { ok: false, error: "At least one message must include content" };
  }

  return { ok: true, data: parsed.data };
}
