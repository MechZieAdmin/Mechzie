import { render } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { describe, expect, it } from "vitest";
import { LoadingScreen } from "@/components/LoadingScreen";

describe("LoadingScreen", () => {
  it("does not block reduced-motion users with the intro loader", () => {
    window.innerWidth = 1024;
    window.localStorage.removeItem("mechzie_loader_seen");

    const { container } = render(
      <MotionConfig reducedMotion="always">
        <LoadingScreen />
      </MotionConfig>,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
