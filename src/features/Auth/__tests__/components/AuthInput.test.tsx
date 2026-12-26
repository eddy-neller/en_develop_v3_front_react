import { render, screen } from "@testing-library/react";
import AuthInput from "@/features/Auth/components/AuthInput";

describe("AuthInput", () => {
  it("should stand out from the card and keep the given props", () => {
    render(
      <AuthInput
        aria-label="Email"
        type="email"
        className="border-destructive"
      />
    );

    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveClass("bg-muted", "border-destructive");
    expect(input).not.toHaveClass("bg-transparent");
  });
});
