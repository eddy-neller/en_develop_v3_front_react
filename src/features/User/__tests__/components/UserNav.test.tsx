import "@/lib/utils/tests/mocks/mockRouterHelper";
import "@/lib/utils/tests/mocks/mockAuthHelper";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthUser } from "@/features/User/types/user";
import UserNav from "@/features/User/components/UserNav";
import { useAuthUser } from "@/features/Auth/hooks/useAuthSession";
import { renderComponentQuery } from "@/lib/utils/tests/renderComponent";
import { Mock, vi } from "vitest";

const logoutSpy = vi.fn();
const mockAuthUser = useAuthUser as Mock;

vi.mock("@/features/Auth/hooks/useLogout", () => ({
  useLogout: () => ({ logout: logoutSpy }),
}));

vi.mock("@/features/Contact/lib/api/contacts");
vi.mock("@/features/Mailbox/lib/api/mailbox");
import { getReceivedContactCount } from "@/features/Contact/lib/api/contacts";
import { getReceivedMessageCount } from "@/features/Mailbox/lib/api/mailbox";

describe("UserNav", () => {
  const setup = () => {
    renderComponentQuery(<UserNav />);
  };

  it("renders nothing when user is not authenticated", () => {
    mockAuthUser.mockReturnValue(null);

    const { container } = renderComponentQuery(<UserNav />);

    expect(container).toBeEmptyDOMElement();
  });

  describe("when user is authenticated", () => {
    const authUser: AuthUser = {
      id: "1",
      roles: ["user"],
    };

    beforeEach(() => {
      mockAuthUser.mockReturnValue(authUser);
      vi.mocked(getReceivedMessageCount).mockResolvedValue(0);
      vi.mocked(getReceivedContactCount).mockResolvedValue(0);
    });

    it("should count what is pending on the button and in the menu", async () => {
      const user = userEvent.setup();
      vi.mocked(getReceivedMessageCount).mockResolvedValue(9);
      vi.mocked(getReceivedContactCount).mockResolvedValue(1);
      setup();

      await user.click(
        await screen.findByRole("button", { name: "User menu, 10 pending" })
      );

      expect(
        screen.getByRole("link", { name: "Mailbox, 9 unread messages" })
      ).toHaveAttribute("href", "/user/mailbox");
      expect(
        screen.getByRole("link", { name: "Contacts, 1 pending request" })
      ).toHaveAttribute("href", "/user/contact?tab=received");
    });

    it("should show no count when nothing is pending", async () => {
      const user = userEvent.setup();
      setup();

      await waitFor(() => expect(getReceivedContactCount).toHaveBeenCalled());
      await user.click(screen.getByRole("button", { name: "User menu" }));

      expect(screen.getByRole("link", { name: "Contacts" })).toHaveAttribute(
        "href",
        "/user/contact"
      );
      expect(screen.queryByText("0")).not.toBeInTheDocument();
    });

    it("should focus the first link when opened with the keyboard", async () => {
      const user = userEvent.setup();
      setup();

      await user.tab();
      await user.keyboard("{Enter}");

      expect(
        await screen.findByRole("link", { name: "Dashboard" })
      ).toHaveFocus();
      expect(logoutSpy).not.toHaveBeenCalled();
    });

    it("renders user dropdown trigger", () => {
      setup();

      expect(
        screen.getByRole("button", { name: /user menu/i })
      ).toBeInTheDocument();
    });

    it("shows user dropdown menu when clicked", async () => {
      setup();

      const userDropdown = screen.getByRole("button", {
        name: /user menu/i,
      });
      await userEvent.click(userDropdown);

      await waitFor(() => {
        expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
        expect(screen.getByText(/profile/i)).toBeInTheDocument();
        expect(screen.getByText(/addresses/i)).toBeInTheDocument();
        expect(screen.getByText(/avatar/i)).toBeInTheDocument();
        expect(screen.getByText(/userbar/i)).toBeInTheDocument();
        expect(screen.getByText(/password/i)).toBeInTheDocument();
        expect(screen.getByText(/logout/i)).toBeInTheDocument();
      });
    });

    it.each([
      [/dashboard/i],
      [/profile/i],
      [/addresses/i],
      [/avatar/i],
      [/userbar/i],
      [/password/i],
    ])("closes user dropdown menu when clicking %s link", async (linkName) => {
      setup();

      const userDropdown = screen.getByRole("button", {
        name: /user menu/i,
      });
      await userEvent.click(userDropdown);

      expect(userDropdown).toHaveAttribute("aria-expanded", "true");

      await userEvent.click(screen.getByRole("link", { name: linkName }));

      await waitFor(() => {
        expect(userDropdown).toHaveAttribute("aria-expanded", "false");
      });
    });

    it("has proper ARIA attributes for user dropdowns", () => {
      setup();

      const userDropdown = screen.getByRole("button", {
        name: /user menu/i,
      });
      expect(userDropdown).toHaveAttribute("aria-haspopup", "menu");
      expect(userDropdown).toHaveAttribute("aria-expanded", "false");
    });

    it("calls logout from the menu", async () => {
      setup();

      await userEvent.click(screen.getByRole("button", { name: /user menu/i }));
      await userEvent.click(screen.getByRole("button", { name: /logout/i }));

      expect(logoutSpy).toHaveBeenCalled();
    });
  });
});
