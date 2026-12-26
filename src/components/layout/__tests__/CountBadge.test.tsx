import { render, screen } from "@testing-library/react";
import CountBadge from "@/components/layout/CountBadge";

describe("CountBadge", () => {
  it("should show the count", () => {
    render(<CountBadge count={7} />);
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  it("should cap a large count", () => {
    render(<CountBadge count={120} />);
    expect(screen.getByText("99+")).toBeInTheDocument();
  });

  it("should render nothing at zero", () => {
    const { container } = render(<CountBadge count={0} />);
    expect(container).toBeEmptyDOMElement();
  });
});
