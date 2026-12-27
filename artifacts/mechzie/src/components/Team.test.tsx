import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Team, TeamCard, teamMembers } from "@/components/Team";

const approvedMembers = [
  ["A.Ganesh", "Founder", "AG"],
  ["Vignan Muraharirao", "Co-Founder", "VM"],
  ["Ananth", "CTO", "A"],
  ["Siva Santosh", "Platform Engineer", "SS"],
  ["Thrishank Chintham", "Full Stack Developer", "TC"],
  ["Jyotish Kumar Borra", "UI/UX Developer", "JB"],
  ["Sudarshan", "Flutter Developer", "S"],
  ["Priya", "Design Engineer", "P"],
];

describe("Team", () => {
  it("contains the eight approved members in order", () => {
    expect(
      teamMembers.map(({ name, designation, initials }) => [name, designation, initials]),
    ).toEqual(approvedMembers);
  });

  it("renders an accessible section with the team photos", () => {
    render(<Team />);

    expect(screen.getByRole("region", { name: "The People Behind MechZie" })).toHaveAttribute("id", "team");
    expect(screen.getAllByRole("article")).toHaveLength(8);
    expect(screen.getAllByRole("img")).toHaveLength(8);

    for (const [name, designation] of approvedMembers) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
      expect(screen.getByText(designation)).toBeInTheDocument();
      expect(screen.getByRole("img", { name: `Portrait of ${name}` })).toBeInTheDocument();
    }
  });

  it("renders real photos lazily when supplied", () => {
    render(
      <TeamCard
        member={{ name: "Test User", designation: "Tester", initials: "TU", image: "/images/team/test.jpg" }}
      />,
    );

    const image = screen.getByRole("img", { name: "Portrait of Test User" });
    expect(image).toHaveAttribute("src", "/images/team/test.jpg");
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("decoding", "async");
  });

  it("falls back to initials if a supplied photo fails", () => {
    render(
      <TeamCard
        member={{ name: "Test User", designation: "Tester", initials: "TU", image: "/broken.jpg" }}
      />,
    );

    fireEvent.error(screen.getByRole("img", { name: "Portrait of Test User" }));

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("TU")).toBeInTheDocument();
  });
});
