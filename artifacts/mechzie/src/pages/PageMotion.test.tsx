import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NotFound from "@/pages/not-found";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsAndConditions from "@/pages/TermsAndConditions";

const pages = [
  ["Privacy Policy", PrivacyPolicy],
  ["Terms & Conditions", TermsAndConditions],
  ["not-found", NotFound],
] as const;

describe("page entrances", () => {
  it.each(pages)("uses the restrained shared entrance on the %s page", (_name, Page) => {
    render(<Page />);

    expect(screen.getByTestId("page-reveal")).toBeInTheDocument();
  });
});
