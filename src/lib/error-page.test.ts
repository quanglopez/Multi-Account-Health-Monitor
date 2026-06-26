import { describe, it, expect } from "vitest";
import { renderErrorPage } from "./error-page";

describe("renderErrorPage", () => {
  it("returns an HTML string", () => {
    const html = renderErrorPage();
    expect(html).toContain("<!doctype html>");
    expect(html).toContain("</html>");
  });

  it("contains the error title", () => {
    const html = renderErrorPage();
    expect(html).toContain("This page didn't load");
  });

  it("contains a reload button", () => {
    const html = renderErrorPage();
    expect(html).toContain("location.reload()");
    expect(html).toContain("Try again");
  });

  it("contains a link to home", () => {
    const html = renderErrorPage();
    expect(html).toContain('href="/"');
    expect(html).toContain("Go home");
  });

  it("includes viewport meta tag", () => {
    const html = renderErrorPage();
    expect(html).toContain('name="viewport"');
  });

  it("includes charset meta tag", () => {
    const html = renderErrorPage();
    expect(html).toContain('charset="utf-8"');
  });
});
