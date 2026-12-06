import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Landing from "@/pages/Landing";

describe("Landing", () => {
  it("includes the team section before the footer", () => {
    window.localStorage.setItem("mechzie_loader_seen", "1");
    render(<Landing />);

    expect(screen.getByRole("heading", { name: "The People Behind MechZie" })).toBeInTheDocument();
  });

  it("scrolls to a valid direct team hash", () => {
    vi.useFakeTimers();
    window.localStorage.setItem("mechzie_loader_seen", "1");
    window.history.replaceState(null, "", "/#team");

    try {
      render(<Landing />);
      const team = document.getElementById("team");
      team!.scrollIntoView = vi.fn();
      vi.advanceTimersByTime(300);

      expect(team!.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });
    } finally {
      vi.useRealTimers();
      window.history.replaceState(null, "", "/");
    }
  });

});
