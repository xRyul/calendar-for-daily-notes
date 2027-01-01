import { requestUrl } from "obsidian";

import { withTimeout } from "./client";
import { DAILY_TITLE_SCHEMA } from "./title";

export function createLocalChat(input: string, timeoutMs: number) {
  const url = new URL(input.trim());
  if (
    !["http:", "https:"].includes(url.protocol) ||
    !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
    url.username || url.password || url.search || url.hash
  ) {
    throw new Error("Use a local server URL such as http://127.0.0.1:1234/v1");
  }
  const base = url.href.replace(/\/+$/, "");

  async function request(path: string, body?: unknown): Promise<unknown> {
    const res = await withTimeout(requestUrl({
      url: `${base}/${path}`,
      method: body ? "POST" : "GET",
      contentType: body ? "application/json" : undefined,
      body: body ? JSON.stringify(body) : undefined,
      throw: false,
    }), timeoutMs, path);
    if (res.status < 200 || res.status >= 300) {
      throw new Error(`Local server returned HTTP ${res.status}`);
    }
    return res.json;
  }

  return {
    async listModels(): Promise<string[]> {
      const result = await request("models") as { data?: Array<{ id?: string }> };
      if (!Array.isArray(result?.data)) {
        throw new Error("Expected a model list from the local server.");
      }
      const ids = result.data.map((entry) => entry?.id)
        .filter((id): id is string => typeof id === "string" && !!id.trim());
      return Array.from(new Set(ids));
    },

    async generate(model: string, prompt: string): Promise<string> {
      if (!model.trim()) {
        throw new Error("Select a local model first.");
      }
      const result = await request("chat/completions", {
        model,
        messages: [{ role: "user", content: prompt }],
        response_format: {
          type: "json_schema",
          json_schema: { name: "daily_title", strict: true, schema: DAILY_TITLE_SCHEMA },
        },
        temperature: 0.2,
        max_tokens: 120,
        stream: false,
      }) as { choices?: Array<{ message?: { content?: string } }> };
      const content = result?.choices?.[0]?.message?.content;
      if (typeof content !== "string" || !content.trim()) {
        throw new Error("The local server returned no title content.");
      }
      return content;
    },
  };
}
