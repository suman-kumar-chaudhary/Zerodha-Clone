// @vitest-environment jsdom
import { render, screen, cleanup } from "@testing-library/react"; // 1. cleanup import karein
import {  describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom"; //
import Hero from "../landingPage/home/Hero"; // Apne Hero component ka sahi path dein


afterEach(() => {
  cleanup();
});

describe("Hero component", () => {
  it("renders hero image", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>,
    );
    const heroImage = screen.getByAltText("Hero image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "Media/Images/homeHero.png");
  });

  it("renders signup link", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>,
    );
    const signupLink = screen.getByRole("link", { name: /sign up for free/i });
    expect(signupLink).toBeInTheDocument();
    expect(signupLink).toHaveAttribute("href", "/Signup");
    expect(signupLink).toHaveClass("btn", "btn-primary");
  });
});
