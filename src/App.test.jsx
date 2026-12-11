import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders the game and accepts all three moves", () => {
  render(<App />);
  expect(screen.getByText("Score")).toBeTruthy();
  for (const name of ["Rock Button", "Paper Button", "Scissors Button"]) {
    fireEvent.click(screen.getByRole("button", { name }));
    expect(screen.getByText("Select Rock, Paper, or Scissors Below")).toBeTruthy();
  }
});
