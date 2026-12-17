import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Projects from "../sections/Projects";

// Import the exact asset names used by the project
import routeImg from "../assets/RouteX.png";
import farmImg from "../assets/Farm.png";
import habitImg from "../assets/habit.png";
import medicineImg from "../assets/medicine.png";
import medizenImg from "../assets/medizen.png";
import shopImg from "../assets/petShop.png";

const expectedAssets = {
  RouteX: routeImg,
  Farm: farmImg,
  habit: habitImg,
  medicine: medicineImg,
  medizen: medizenImg,
  petShop: shopImg,
};

describe("Projects section assertions", () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("renders all projects with correct names", () => {
    render(<Projects />);

    expect(
      screen.getByText(/RouteX – Smart Last-Mile Delivery System/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/MediZen – Digital Healthcare Platform/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/GreenLeaf - Smart Farm Platform/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Online Medicine Ordering System/)
    ).toBeInTheDocument();
    expect(screen.getByText(/Habit Tracker App/)).toBeInTheDocument();
    expect(screen.getByText(/Pet Item Shop UI Design/)).toBeInTheDocument();
  });

  it("uses the correct asset image names unchanged", () => {
    render(<Projects />);

    const images = screen.getAllByRole("img");
    const srcs = images.map((img) => img.getAttribute("src"));

    Object.values(expectedAssets).forEach((assetSrc) => {
      expect(srcs).toContain(assetSrc);
    });
  });

  it("does not change the project name identifiers", () => {
    const { container } = render(<Projects />);
    const html = container.innerHTML;

    expect(html).toContain("RouteX");
    expect(html).toContain("Farm");
    expect(html).toContain("habit");
    expect(html).toContain("medicine");
    expect(html).toContain("medizen");
    expect(html).toContain("petShop");
  });
});
