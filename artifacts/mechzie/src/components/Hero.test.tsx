import { render, screen } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { describe, expect, it, vi } from "vitest";
import { Hero } from "@/components/Hero";

describe("Hero motion", () => {
  it("does not measure or run the route animation with reduced motion", () => {
    const geometry = vi.spyOn(window.SVGElement.prototype as SVGPathElement, "getTotalLength");

    render(
      <MotionConfig reducedMotion="always">
        <Hero />
      </MotionConfig>,
    );

    expect(geometry).not.toHaveBeenCalled();
  });

  it("shows the headline and CTA immediately with reduced motion", () => {
    render(
      <MotionConfig reducedMotion="always">
        <Hero />
      </MotionConfig>,
    );

    expect(screen.getByRole("heading", { name: "Your Vehicle" })).not.toHaveStyle({ opacity: "0" });
    expect(screen.getByTestId("hero-cta-book").parentElement).not.toHaveStyle({ opacity: "0" });
    expect(screen.getByTestId("hero-visual")).not.toHaveStyle({ opacity: "0" });
  });
});
