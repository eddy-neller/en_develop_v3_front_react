import { render, screen } from "@testing-library/react";
import AuthFormCard from "@/features/Auth/components/Layout/AuthFormCard";

describe("AuthFormCard", () => {
  const setup = (title?: string) => {
    return render(
      <AuthFormCard title={title}>
        <p>Form body</p>
      </AuthFormCard>
    );
  };

  it("should render the title above the content", () => {
    setup("Sign in");

    expect(screen.getByText("Sign in")).toBeInTheDocument();
    expect(screen.getByText("Form body")).toBeInTheDocument();
  });

  it("should leave out the header without a title", () => {
    const { container } = setup();

    expect(
      container.querySelector("[data-slot='card-header']")
    ).not.toBeInTheDocument();
    expect(screen.getByText("Form body")).toBeInTheDocument();
  });
});
