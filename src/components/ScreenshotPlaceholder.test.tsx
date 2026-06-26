import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ScreenshotPlaceholder } from "./ScreenshotPlaceholder";

describe("ScreenshotPlaceholder", () => {
  it("renders platform label", () => {
    render(<ScreenshotPlaceholder platform="Facebook" profileName="FB_Test" />);
    expect(screen.getByText("Facebook")).toBeInTheDocument();
  });

  it("renders profile name", () => {
    render(<ScreenshotPlaceholder platform="TikTok" profileName="TT_Shop_01" />);
    expect(screen.getByText("TT_Shop_01")).toBeInTheDocument();
  });

  it("renders screenshot simulation text when status is provided", () => {
    render(<ScreenshotPlaceholder platform="Shopee" profileName="Shop_01" status="OK" />);
    expect(screen.getByText("Ảnh chụp màn hình mô phỏng")).toBeInTheDocument();
  });

  it("does not render screenshot simulation text when status is omitted", () => {
    render(<ScreenshotPlaceholder platform="Gmail" profileName="Gmail_01" />);
    expect(screen.queryByText("Ảnh chụp màn hình mô phỏng")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <ScreenshotPlaceholder platform="Zalo" profileName="Zalo_01" className="h-40" />,
    );
    expect(container.firstChild).toHaveClass("h-40");
  });

  it("renders an SVG icon", () => {
    const { container } = render(<ScreenshotPlaceholder platform="Facebook" profileName="FB_01" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it.each([
    ["Facebook", "from-blue-500/20"],
    ["TikTok", "from-pink-500/20"],
    ["Shopee", "from-orange-500/20"],
    ["Gmail", "from-red-500/20"],
    ["Zalo", "from-sky-500/20"],
    ["Khác", "from-slate-500/20"],
  ] as const)("applies correct gradient for %s", (platform, expectedClass) => {
    const { container } = render(<ScreenshotPlaceholder platform={platform} profileName="test" />);
    expect(container.firstChild).toHaveClass(expectedClass);
  });
});
