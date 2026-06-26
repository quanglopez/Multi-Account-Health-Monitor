import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmptyState } from "./EmptyState";
import { AlertCircle } from "lucide-react";

describe("EmptyState", () => {
  it("renders title text", () => {
    render(<EmptyState title="No items found" />);
    expect(screen.getByText("No items found")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(<EmptyState title="Empty" description="Nothing here yet" />);
    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
  });

  it("does not render description when not provided", () => {
    const { container } = render(<EmptyState title="Empty" />);
    const paragraphs = container.querySelectorAll("p");
    expect(paragraphs).toHaveLength(0);
  });

  it("renders action button when actionLabel and onAction are provided", () => {
    const handler = vi.fn();
    render(<EmptyState title="Empty" actionLabel="Add item" onAction={handler} />);
    expect(screen.getByRole("button", { name: "Add item" })).toBeInTheDocument();
  });

  it("does not render button when only actionLabel is provided without onAction", () => {
    render(<EmptyState title="Empty" actionLabel="Add item" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("does not render button when only onAction is provided without actionLabel", () => {
    render(<EmptyState title="Empty" onAction={() => {}} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("calls onAction when button is clicked", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    render(<EmptyState title="Empty" actionLabel="Click me" onAction={handler} />);

    await user.click(screen.getByRole("button", { name: "Click me" }));
    expect(handler).toHaveBeenCalledOnce();
  });

  it("accepts a custom icon", () => {
    const { container } = render(<EmptyState title="Alert" icon={AlertCircle} />);
    // The SVG should be rendered
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
