import { describe, it, expect } from "bun:test";
import { parseBrewAnalytics } from "./brew";

describe("parseBrewAnalytics", () => {
  it("parses the current Homebrew items array schema", () => {
    const map = parseBrewAnalytics({
      total_items: 2,
      items: [
        { formula: "ripgrep", count: "86,739" },
        { formula: "gh", count: "372,466" },
      ],
    });
    expect(map.get("ripgrep")).toBe(86739);
    expect(map.get("gh")).toBe(372466);
  });

  it("remains compatible with the legacy formulae map schema", () => {
    const map = parseBrewAnalytics({
      total_items: 1,
      formulae: {
        ripgrep: [
          { formula: "ripgrep", count: "1,000" },
          { formula: "ripgrep --HEAD", count: "25" },
        ],
      },
    });
    expect(map.get("ripgrep")).toBe(1025);
  });
});
