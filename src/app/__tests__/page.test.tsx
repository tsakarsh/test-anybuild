import { render, screen } from "@testing-library/react";
import Home from "../page";

describe("Home page", () => {
  it("renders Bye bye", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: /bye bye/i })).toBeInTheDocument();
  });
});
