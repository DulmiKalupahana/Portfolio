import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import About from "../sections/About";

describe("About section assertions", () => {
  afterEach(() => {
    cleanup();
  });

  it("uses the CV asset name unchanged", () => {
    render(<About />);

    const cvLink = screen.getByRole("link", { name: /download resume/i });
    expect(cvLink).toBeInTheDocument();
    expect(cvLink.getAttribute("download")).toBe("CV.pdf");
    expect(cvLink.getAttribute("href")).toContain("CV.pdf");
  });

  it("preserves the CV name identifier", () => {
    const { container } = render(<About />);
    const html = container.innerHTML;
    expect(html).toContain("CV");
    expect(html).toContain("CV.pdf");
  });
});
