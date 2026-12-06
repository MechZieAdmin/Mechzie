import { fireEvent, render, screen } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { describe, expect, it } from "vitest";
import * as animations from "@/components/ui/card-animations";

const { FadeSlideIn, TiltCard } = animations;

describe("motion primitives", () => {
  it("keeps reveal content visible when reduced motion is requested", () => {
    render(
      <MotionConfig reducedMotion="always">
        <FadeSlideIn>
          <span>Readable content</span>
        </FadeSlideIn>
      </MotionConfig>,
    );

    const wrapper = screen.getByText("Readable content").parentElement;
    expect(wrapper).not.toHaveStyle({ opacity: "0" });
    expect(wrapper?.style.transform ?? "").not.toContain("translate");
  });

  it("disables tilt and its rendering cost for reduced motion", () => {
    const { container } = render(
      <MotionConfig reducedMotion="always">
        <TiltCard>
          <span>Card content</span>
        </TiltCard>
      </MotionConfig>,
    );

    const card = container.firstElementChild as HTMLElement;
    fireEvent.mouseEnter(card);
    fireEvent.mouseMove(card, { clientX: 40, clientY: 40 });

    expect(card.className).not.toContain("will-change-transform");
    expect(card.style.transform).not.toContain("rotateX");
  });

  it("does not reserve tilt rendering on coarse-pointer devices", () => {
    const { container } = render(
      <TiltCard>
        <span>Touch content</span>
      </TiltCard>,
    );

    expect((container.firstElementChild as HTMLElement).className).not.toContain("will-change-transform");
  });

  it("provides a reduced-motion-safe page entrance", () => {
    const PageReveal = (animations as Record<string, unknown>).PageReveal;
    expect(PageReveal).toBeTypeOf("function");
    if (typeof PageReveal !== "function") return;
    const Component = PageReveal as typeof FadeSlideIn;

    render(
      <MotionConfig reducedMotion="always">
        <Component>
          <span>Legal content</span>
        </Component>
      </MotionConfig>,
    );

    const wrapper = screen.getByText("Legal content").parentElement;
    expect(wrapper).not.toHaveStyle({ opacity: "0" });
    expect(wrapper?.style.transform ?? "").not.toContain("translate");
  });
});
