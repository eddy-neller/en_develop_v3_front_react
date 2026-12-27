import { render, screen } from "@testing-library/react";
import PasswordInput from "@/components/PasswordInput";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

describe("Field", () => {
  it("should describe each invalid field by its own error", () => {
    render(
      <>
        <Field>
          <Input aria-label="Email" aria-invalid />
          <FieldError errors={[{ message: "Email is required" }]} />
        </Field>
        <Field>
          <Textarea aria-label="Message" aria-invalid />
          <FieldError errors={[{ message: "Message is required" }]} />
        </Field>
        <Field>
          <PasswordInput
            aria-label="Password"
            aria-invalid
            showLabel="Show"
            hideLabel="Hide"
            autoComplete="current-password"
          />
          <FieldError errors={[{ message: "Password is required" }]} />
        </Field>
      </>
    );

    for (const name of ["Email", "Message", "Password"]) {
      expect(screen.getByLabelText(name)).toHaveAccessibleDescription(
        `${name} is required`
      );
    }
  });

  it("should not describe a valid field", () => {
    render(
      <Field>
        <Input aria-label="Email" aria-invalid={false} />
        <FieldError />
      </Field>
    );

    expect(screen.getByLabelText("Email")).not.toHaveAttribute(
      "aria-describedby"
    );
  });

  it("should describe a field by its hint, then by its error", () => {
    const setup = (isInvalid: boolean, hint: string | null) => (
      <Field>
        <Input aria-label="Avatar" aria-invalid={isInvalid} />
        {hint && <FieldDescription>{hint}</FieldDescription>}
        {isInvalid && <FieldError>Too large.</FieldError>}
      </Field>
    );
    const { rerender } = render(setup(false, "2 MB at most."));
    const input = screen.getByLabelText("Avatar");
    expect(input).toHaveAccessibleDescription("2 MB at most.");

    rerender(setup(true, "2 MB at most."));
    expect(input).toHaveAccessibleDescription("2 MB at most. Too large.");

    rerender(setup(false, null));
    expect(input).not.toHaveAttribute("aria-describedby");
  });

  it("should keep the description given to the field", () => {
    render(
      <Field>
        <Input aria-label="Email" aria-invalid aria-describedby="hint" />
        <p id="hint">Never shared.</p>
        <FieldError errors={[{ message: "Email is required" }]} />
      </Field>
    );

    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      "Never shared. Email is required"
    );
  });

  it("should tell the error of a group from those of its fields", () => {
    render(
      <FieldSet>
        <Input aria-label="Search" aria-invalid />
        <Field>
          <Input aria-label="Email" aria-invalid />
          <FieldError errors={[{ message: "Email is required" }]} />
        </Field>
        <FieldError errors={[{ message: "Choose a member" }]} />
      </FieldSet>
    );

    expect(screen.getByLabelText("Search")).toHaveAccessibleDescription(
      "Choose a member"
    );
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      "Email is required"
    );
  });
});
