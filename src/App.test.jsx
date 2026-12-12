import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";
import rockLeft from "./images/rock-left.png";
import paperLeft from "./images/paper-left.png";
import scissorsLeft from "./images/scissors-left.png";
import rockRight from "./images/rock-right.png";
import paperRight from "./images/paper-right.png";
import scissorsRight from "./images/scissors-right.png";

test("displays the selected player hand and a valid CPU hand for each move", () => {
  render(<App />);
  expect(screen.getByText("Score")).toBeTruthy();
  expect(screen.getByAltText("Player Result").getAttribute("src")).toBe(rockLeft);

  const moves = [
    ["Rock Button", rockLeft],
    ["Paper Button", paperLeft],
    ["Scissors Button", scissorsLeft],
  ];
  for (const [button, image] of moves) {
    fireEvent.click(screen.getByRole("button", { name: button }));
    expect(screen.getByAltText("Player Result").getAttribute("src")).toBe(image);
    expect([rockRight, paperRight, scissorsRight]).toContain(
      screen.getByAltText("CPU Result").getAttribute("src"),
    );
  }
});
