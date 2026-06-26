import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatCard } from "./StatCard";
import { Activity } from "lucide-react";

describe("StatCard", () => {
  it("renders label and value", () => {
    render(<StatCard label="Total accounts" value={42} />);
    expect(screen.getByText("Total accounts")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("renders string value", () => {
    render(<StatCard label="Status" value="Active" />);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders hint when provided", () => {
    render(<StatCard label="Accounts" value={10} hint="+2 from yesterday" />);
    expect(screen.getByText("+2 from yesterday")).toBeInTheDocument();
  });

  it("does not render hint when not provided", () => {
    const { container } = render(<StatCard label="Accounts" value={10} />);
    // label + value = 2 paragraphs, no hint paragraph
    const allP = container.querySelectorAll("p");
    expect(allP).toHaveLength(2);
  });

  it("renders icon when provided", () => {
    const { container } = render(<StatCard label="Active" value={5} icon={Activity} />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("does not render icon container when no icon", () => {
    const { container } = render(<StatCard label="Active" value={5} />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("applies tone class for icon container", () => {
    const { container } = render(
      <StatCard label="Errors" value={3} icon={Activity} tone="danger" />,
    );
    const iconContainer = container.querySelector("svg")?.parentElement;
    expect(iconContainer?.className).toContain("bg-destructive");
  });

  it("uses default tone when none specified", () => {
    const { container } = render(<StatCard label="Default" value={0} icon={Activity} />);
    const iconContainer = container.querySelector("svg")?.parentElement;
    expect(iconContainer?.className).toContain("bg-muted");
  });
});
