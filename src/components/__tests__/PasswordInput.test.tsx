import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import PasswordInput from "@/components/PasswordInput";

describe("PasswordInput", () => {
  const setup = (props?: Partial<ComponentProps<typeof PasswordInput>>) => {
    render(
      <>
        <label htmlFor="password">Password</label>
        <PasswordInput
          id="password"
          showLabel="Show password"
          hideLabel="Hide password"
          autoComplete="current-password"
          {...props}
        />
      </>
    );
    return screen.getByLabelText("Password");
  };

  it("should show and hide the password without losing it", async () => {
    const user = userEvent.setup();
    const input = setup();
    await user.type(input, "Secret1!");
    expect(input).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Hide password" }));
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveValue("Secret1!");
  });

  it("should announce an invalid field", () => {
    expect(setup({ "aria-invalid": true })).toBeInvalid();
  });

  it("should pass the given props to the field", () => {
    const input = setup({
      placeholder: "Your password",
      autoComplete: "new-password",
    });

    expect(input).toHaveAttribute("placeholder", "Your password");
    expect(input).toHaveAttribute("autocomplete", "new-password");
    expect(input).toBeValid();
  });
});
