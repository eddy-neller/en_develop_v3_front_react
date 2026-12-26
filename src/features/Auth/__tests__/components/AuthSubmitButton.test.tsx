import { render, screen } from "@testing-library/react";
import { Send } from "lucide-react";
import AuthSubmitButton from "@/features/Auth/components/AuthSubmitButton";

describe("AuthSubmitButton", () => {
  const setup = (isBusy = false) => {
    return render(
      <AuthSubmitButton
        isBusy={isBusy}
        label="Send"
        busyLabel="Sending…"
        icon={<Send />}
      />
    );
  };

  it("should render a full-width submit button", () => {
    setup();

    const button = screen.getByRole("button", { name: "Send" });
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveClass("w-full");
    expect(button).toBeEnabled();
  });

  it("should be disabled with its busy label while submitting", () => {
    setup(true);

    const button = screen.getByRole("button", { name: "Sending…" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });
});
