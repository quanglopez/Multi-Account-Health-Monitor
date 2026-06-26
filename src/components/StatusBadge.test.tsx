import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusBadge, statusLabel } from "./StatusBadge";
import type { AccountStatus } from "@/lib/types";

describe("StatusBadge", () => {
  const statuses: AccountStatus[] = [
    "OK",
    "NEED_LOGIN",
    "WARNING",
    "CHECKPOINT",
    "ERROR",
    "UNKNOWN",
  ];

  it.each(statuses)("renders label for status %s", (status) => {
    render(<StatusBadge status={status} />);
    expect(screen.getByText(statusLabel(status))).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<StatusBadge status="OK" className="custom-class" />);
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("renders a dot indicator element", () => {
    const { container } = render(<StatusBadge status="OK" />);
    const dot = container.querySelector("span span");
    expect(dot).toBeInTheDocument();
  });
});

describe("statusLabel", () => {
  it("returns 'Hoạt động tốt' for OK", () => {
    expect(statusLabel("OK")).toBe("Hoạt động tốt");
  });

  it("returns 'Cần đăng nhập' for NEED_LOGIN", () => {
    expect(statusLabel("NEED_LOGIN")).toBe("Cần đăng nhập");
  });

  it("returns 'Cảnh báo' for WARNING", () => {
    expect(statusLabel("WARNING")).toBe("Cảnh báo");
  });

  it("returns 'Checkpoint' for CHECKPOINT", () => {
    expect(statusLabel("CHECKPOINT")).toBe("Checkpoint");
  });

  it("returns 'Lỗi' for ERROR", () => {
    expect(statusLabel("ERROR")).toBe("Lỗi");
  });

  it("returns 'Chưa kiểm tra' for UNKNOWN", () => {
    expect(statusLabel("UNKNOWN")).toBe("Chưa kiểm tra");
  });
});
