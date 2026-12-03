import { describe, expect, it } from "vitest";
import { fromPlayPath, legacyGameRedirect, toPlayPath } from "~/play/paths";

describe("playground paths", () => {
  it.each([
    ["/", "/play"],
    ["/about", "/play/about"],
    ["/work/some-study", "/play/work/some-study"],
  ])("converts %s to %s and back", (game, url) => {
    expect(toPlayPath(game)).toBe(url);
    expect(fromPlayPath(url)).toBe(game);
  });

  it.each(["/play", "/play/about", "https://example.com", "//example.com", "#top"])(
    "leaves %s unchanged",
    (path) => expect(toPlayPath(path)).toBe(path),
  );

  it("does not mistake similar paths for the playground", () => {
    expect(fromPlayPath("/playlist")).toBe("/playlist");
    expect(toPlayPath("/playlist")).toBe("/play/playlist");
  });

  it.each([
    ["/eryndor", "/play/eryndor"],
    ["/the-scroll/", "/play/the-scroll"],
    ["/%E2%93%BA%E2%93%B7%E2%93%BB%E2%93%B8", "/play/⓺⓷⓻⓸"],
  ])("redirects the old game link %s", (path, target) => {
    expect(legacyGameRedirect(path)).toBe(target);
  });

  it.each(["/about", "/nope", "/%"])("does not redirect %s", (path) => {
    expect(legacyGameRedirect(path)).toBeNull();
  });
});
