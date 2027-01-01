import { requestUrl } from "obsidian";

import { createLocalChat } from "./localChat";
import { DAILY_TITLE_SCHEMA, parseDailyTitleParts } from "./title";

jest.mock("obsidian", () => ({ requestUrl: jest.fn() }));

describe("local chat titles", () => {
  const send = requestUrl as jest.MockedFunction<typeof requestUrl>;
  function reply(json: unknown, status = 200) {
    send.mockResolvedValue({
      status, json, headers: {}, text: JSON.stringify(json), arrayBuffer: new ArrayBuffer(0),
    });
  }

  const model = "local-id";
  const prompt = "春の記録 🌱";
  const response = { keywords: ["One", "Two", "Three"], description: "A short note." };
  const baseUrl = "http://127.0.0.1:1234/v1/";
  const client = () => createLocalChat(baseUrl, 0);

  beforeEach(() => { send.mockReset(); });

  it("lists served models without contacting Ollama", async () => {
    reply({ data: [{ id: model }, { id: "other" }, { id: model }] });
    expect(await client().listModels()).toEqual([model, "other"]);
    expect(send).toHaveBeenCalledWith(expect.objectContaining({
      url: baseUrl + "models", method: "GET",
    }));
  });

  it("asks once for the existing title schema and parses the returned content", async () => {
    reply({
      choices: [{ message: { content: JSON.stringify(response) } }],
    });
    const result = await client().generate(model, prompt);
    expect(parseDailyTitleParts(JSON.parse(result))).toEqual(response);
    expect(send).toHaveBeenCalledTimes(1);
    const [request] = send.mock.calls[0];
    expect(request).toMatchObject({ url: baseUrl + "chat/completions", method: "POST" });
    if (typeof request === "string" || typeof request.body !== "string") {
      throw new Error("Missing request body");
    }
    expect(JSON.parse(request.body)).toEqual({
      model,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_schema", json_schema: {
        name: "daily_title", strict: true, schema: DAILY_TITLE_SCHEMA,
      } },
      temperature: 0.2, max_tokens: 120, stream: false,
    });
  });

  it.each(["https://example.org/v1", "http://localhost.example.org", "http://user@localhost", ""])(
    "rejects a non-local or malformed base URL (%s)", (url) => {
      expect(() => createLocalChat(url, 1000)).toThrow();
    }
  );

  it("never retries generation on HTTP errors or exposes the response body", async () => {
    reply(prompt, 503);
    await expect(client().generate(model, prompt)).rejects.toThrow(/^Local server returned HTTP 503$/);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("requires a model and nonempty content", async () => {
    reply({ choices: [] });
    await expect(client().generate("  ", prompt)).rejects.toThrow(/model/);
    await expect(client().generate(model, prompt)).rejects.toThrow(/content/);
    expect(send).toHaveBeenCalledTimes(1);
  });
});
