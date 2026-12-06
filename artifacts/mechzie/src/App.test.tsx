import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("App", () => {
  it("provides the shared scroll-progress treatment", () => {
    window.localStorage.setItem("mechzie_loader_seen", "1");
    render(<App />);

    expect(screen.getByTestId("scroll-progress")).toBeInTheDocument();
  });
});
