import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../page";
import { ThemeProvider } from "../context/ThemeContext";

function renderWithTheme() {
  return render(
    <ThemeProvider>
      <Home />
    </ThemeProvider>
  );
}

describe("Home page", () => {
  it("renders Hello, World!", () => {
    renderWithTheme();
    expect(screen.getByRole("heading", { name: /hello, world!/i })).toBeInTheDocument();
  });

  it("renders the theme toggle button", () => {
    renderWithTheme();
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("starts in light mode", () => {
    renderWithTheme();
    expect(screen.getByRole("button")).toHaveTextContent(/switch to dark mode/i);
  });

  it("toggles to dark mode on button click", () => {
    renderWithTheme();
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(button).toHaveTextContent(/switch to light mode/i);
  });

  it("toggles back to light mode on second click", () => {
    renderWithTheme();
    const button = screen.getByRole("button");
    fireEvent.click(button);
    fireEvent.click(button);
    expect(button).toHaveTextContent(/switch to dark mode/i);
  });
});
