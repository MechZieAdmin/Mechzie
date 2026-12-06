import { describe, expect, it, vi } from "vitest";
import * as links from "@/lib/links";

const { LINKS, scrollToAnchor } = links;

describe("LINKS.anchors", () => {
  it("provides one canonical team anchor", () => {
    expect(LINKS.anchors.team).toBe("#team");
  });
});

describe("landing route detection", () => {
  it("does not send missing landing hashes through the cross-route fallback", () => {
    const isLandingRoute = (links as Record<string, unknown>).isLandingRoute;
    expect(isLandingRoute).toBeTypeOf("function");
    if (typeof isLandingRoute !== "function") return;

    expect(isLandingRoute("/")).toBe(true);
    expect(isLandingRoute("/privacy-policy")).toBe(false);
  });
});

describe("scrollToAnchor", () => {
  it("uses instant scrolling when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const section = document.createElement("div");
    section.id = "team";
    section.scrollIntoView = vi.fn();
    document.body.append(section);

    scrollToAnchor(LINKS.anchors.team);

    expect(section.scrollIntoView).toHaveBeenCalledWith({ behavior: "auto" });
    section.remove();
  });
});
