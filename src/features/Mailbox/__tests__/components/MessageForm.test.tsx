import "@/lib/utils/tests/mocks/mockAuthHelper";
import "@/lib/utils/tests/mocks/mockRouterHelper";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useAuthUser } from "@/features/Auth/hooks/useAuthSession";
import { renderComponentQuery } from "@/lib/utils/tests/renderComponent";
import { isUnloadHeld } from "@/lib/utils/tests/base-tests";
import rawOtherMember from "@/features/User/__tests__/fixtures/member-other.json";
import userMember from "@/features/User/__tests__/fixtures/user-member.json";
import type { CommunityMember } from "@/features/User/types/member";
vi.mock("@/features/User/lib/api/member", () => ({
  getOtherMembers: vi.fn(),
}));
import { getOtherMembers } from "@/features/User/lib/api/member";
import MessageForm from "@/features/Mailbox/components/MessageForm";

const bruno = rawOtherMember as CommunityMember;
const crowd: CommunityMember[] = Array.from({ length: 9 }, (_, index) => ({
  ...bruno,
  userAccountId: `b3000000-0000-4000-8000-00000000000${index}`,
  username: `member${index}`,
}));

describe("MessageForm", () => {
  const setup = (recipients: number) => {
    vi.mocked(useAuthUser).mockReturnValue({
      id: userMember.id,
      roles: userMember.roles,
    });
    vi.mocked(getOtherMembers).mockResolvedValue({
      items: crowd,
      totalItems: 9,
      totalPages: 1,
    });
    return renderComponentQuery(
      <MessageForm
        defaultRecipients={crowd.slice(0, recipients)}
        defaultValues={{ subject: "", body: "" }}
        sender={bruno}
      />
    );
  };
  const findMember = async (name: string) => {
    const user = userEvent.setup();
    await user.type(screen.getByRole("searchbox"), "member");
    const list = await screen.findByRole("list", { name: "Members" });
    return within(list).getByRole("button", { name });
  };

  it("should warn before leaving once started", async () => {
    const user = userEvent.setup();
    setup(1);
    expect(isUnloadHeld()).toBe(false);

    await user.type(screen.getByLabelText("Message"), "Hello");

    expect(isUnloadHeld()).toBe(true);
  });

  it("should accept an eighth recipient", async () => {
    setup(7);
    expect(await findMember("member8")).toBeEnabled();
  });

  it("should stop at eight recipients", async () => {
    setup(8);
    expect(await findMember("member8")).toBeDisabled();
  });

  it("should describe each invalid field by its own error", async () => {
    const user = userEvent.setup();
    setup(0);

    await user.click(screen.getByRole("button", { name: "Send the message" }));

    expect(await screen.findAllByRole("alert")).toHaveLength(3);
    for (const [role, name] of [
      ["searchbox", "Search a member"],
      ["textbox", "Subject"],
      ["textbox", "Message"],
    ] as const) {
      const field = screen.getByRole(role, { name });
      expect(field).toBeInvalid();
      expect(field).toHaveAccessibleDescription(/\S/);
    }
    // Le focus va à la première erreur, dans l'ordre de la page.
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });
});
