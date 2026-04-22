import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./api", () => ({
  fetchServices: jest.fn(() => Promise.resolve([])),
  bookService: jest.fn(() => Promise.resolve()),
}));

test("renders hero and brand", async () => {
  render(<App />);
  expect(screen.getByText(/ClearFlow/i)).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /plumbing that flows/i })
  ).toBeInTheDocument();
});
