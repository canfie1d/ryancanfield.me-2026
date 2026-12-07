import { describe, expect, it } from "vitest";
import { isSameOrigin, isValidUsername, readGameWrite } from "~/server/gameWrites";

const url = "https://ryancanfield.me/api/save-user-state";
const post = (body: string, headers: Record<string, string> = { "sec-fetch-site": "same-origin" }) =>
  new Request(url, { method: "POST", body, headers });

describe("game write checks", () => {
  it("accepts same-site requests by Sec-Fetch-Site or Origin", () => {
    expect(isSameOrigin(post("{}"))).toBe(true);
    expect(isSameOrigin(post("{}", { origin: "https://ryancanfield.me" }))).toBe(true);
  });

  it("refuses other websites and requests with no origin", () => {
    expect(isSameOrigin(post("{}", { "sec-fetch-site": "cross-site" }))).toBe(false);
    expect(isSameOrigin(post("{}", { origin: "https://evil.example" }))).toBe(false);
    expect(isSameOrigin(post("{}", {}))).toBe(false);
  });

  it.each(["ashen-ember-keeper", "test-user"])("accepts username %s", (name) => {
    expect(isValidUsername(name)).toBe(true);
  });

  it.each(["", "a/b", "../x", "x".repeat(65), 42])("refuses username %s", (name) => {
    expect(isValidUsername(name)).toBe(false);
  });

  it("returns status codes for refused writes", async () => {
    const status = async (req: Request) => {
      const r = await readGameWrite(req);
      return "error" in r ? r.error.status : 200;
    };
    expect(await status(post('{"username":"a"}', { "sec-fetch-site": "cross-site" }))).toBe(403);
    expect(await status(post(JSON.stringify({ username: "a", pad: "x".repeat(17000) })))).toBe(413);
    expect(await status(post("not json"))).toBe(400);
    expect(await status(post('{"username":"a b"}'))).toBe(400);
    expect(await status(post('{"username":"ashen-ember"}'))).toBe(200);
  });
});
