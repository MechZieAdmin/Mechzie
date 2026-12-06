import { act, fireEvent, render, screen } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const OriginalObserver = window.IntersectionObserver;

afterEach(() => {
  vi.stubGlobal("IntersectionObserver", OriginalObserver);
});

describe("Team navigation", () => {
  it("is available in desktop and mobile navigation", () => {
    render(<Navbar />);

    expect(screen.getByRole("button", { name: "Team" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getAllByRole("button", { name: "Team" })).toHaveLength(2);
  });

  it("is available in footer navigation", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Team" })).toHaveAttribute("href", "#team");
  });

  it("marks Team active when its section intersects", () => {
    const team = document.createElement("section");
    team.id = "team";
    document.body.append(team);

    let callback: IntersectionObserverCallback | undefined;
    const observe = vi.fn();
    class ObserverMock {
      constructor(onIntersect: IntersectionObserverCallback) {
        callback = onIntersect;
      }
      observe = observe;
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("IntersectionObserver", ObserverMock);

    render(<Navbar />);
    expect(observe).toHaveBeenCalledWith(team);

    act(() => {
      callback?.([
        {
          isIntersecting: true,
          target: team,
          boundingClientRect: { top: 0 },
        } as unknown as IntersectionObserverEntry,
      ], {} as IntersectionObserver);
    });

    expect(
      screen.getByRole("button", { name: "Team" }).querySelector("span.absolute.inset-0"),
    ).toBeInTheDocument();
    team.remove();
  });

  it("shows mobile controls immediately with reduced motion", () => {
    render(
      <MotionConfig reducedMotion="always">
        <Navbar />
      </MotionConfig>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const mobileTeam = screen.getAllByRole("button", { name: "Team" }).at(-1);
    const mobileCta = screen.getAllByRole("button", { name: "Get the App" }).at(-1);

    expect(mobileTeam).not.toHaveStyle({ opacity: "0" });
    expect(mobileCta).not.toHaveStyle({ opacity: "0" });
  });

  it("makes the mobile menu scrollable on short screens", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    const navigation = screen.getByRole("navigation", { name: "Mobile navigation" });
    expect(navigation.parentElement).toHaveClass("overflow-y-auto");
    expect(screen.getAllByRole("button", { name: "Get the App" }).at(-1)).toHaveClass("shrink-0");
  });
});
