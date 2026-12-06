import { render, screen } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { describe, expect, it } from "vitest";

const scrollProgressModules = import.meta.glob<typeof import("@/components/ScrollProgress")>("./ScrollProgress.tsx");

async function loadScrollProgress() {
  const load = scrollProgressModules["./ScrollProgress.tsx"];
  return load ? load() : null;
}

describe("ScrollProgress", () => {
  it("renders a non-interactive scroll indicator", async () => {
    const module = await loadScrollProgress();
    expect(module).not.toBeNull();
    if (!module) return;

    const { ScrollProgress } = module;
    render(<ScrollProgress />);

    expect(screen.getByTestId("scroll-progress")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByTestId("scroll-progress")).toHaveClass("pointer-events-none");
  });

  it("is omitted when reduced motion is requested", async () => {
    const module = await loadScrollProgress();
    expect(module).not.toBeNull();
    if (!module) return;

    const { ScrollProgress } = module;
    const { container } = render(
      <MotionConfig reducedMotion="always">
        <ScrollProgress />
      </MotionConfig>,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
