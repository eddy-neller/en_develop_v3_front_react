import "@/lib/utils/tests/mocks/mockAuthHelper";
import { screen, waitFor, within } from "@testing-library/react";
import { useAuthUser } from "@/features/Auth/hooks/useAuthSession";
import { renderPage } from "@/lib/utils/tests/renderPage";
import { expectSpinnerWhileLoading } from "@/lib/utils/tests/base-tests";
import { makeAxiosError } from "@/lib/utils/tests/axiosHelper";
import rawMember from "@/features/User/__tests__/fixtures/member.json";
import rawOtherMember from "@/features/User/__tests__/fixtures/member-other.json";
import rawAnonymous from "@/features/User/__tests__/fixtures/member-anonymous.json";
import rawContacts from "@/features/Contact/__tests__/fixtures/contacts.json";
import rawReceived from "@/features/Contact/__tests__/fixtures/contacts-received.json";
import rawIgnored from "@/features/Contact/__tests__/fixtures/contacts-ignored.json";
import type { Contact } from "@/features/Contact/types/contact";
import type { CommunityMember } from "@/features/User/types/member";

vi.mock("@/features/User/lib/api/member", () => ({
  getMember: vi.fn(),
  getMyMember: vi.fn(),
}));

vi.mock("@/features/Contact/lib/api/contacts");

import { getMember } from "@/features/User/lib/api/member";
import {
  getContacts,
  getReceivedContactCount,
  getReceivedContacts,
} from "@/features/Contact/lib/api/contacts";

const member = rawMember as CommunityMember;
const anonymous = rawAnonymous as CommunityMember;
const otherMember = rawOtherMember as CommunityMember;
const contacts = rawContacts as Contact[];
const received = rawReceived as Contact[];
const ignored = rawIgnored as Contact[];

describe("UserPublicProfilePage", () => {
  let rendered: ReturnType<typeof renderPage> | undefined;

  // Visiteur sans compte : la page est publique.
  const setup = (id = member.userAccountId) => {
    rendered = renderPage(`/public-profile/${id}`);
  };

  beforeEach(() => {
    vi.mocked(getMember).mockResolvedValue(member);
    vi.mocked(getContacts).mockResolvedValue({
      items: [],
      totalItems: 0,
      totalPages: 1,
    });
    vi.mocked(getReceivedContacts).mockResolvedValue({
      items: [],
      totalItems: 0,
      totalPages: 1,
    });
    vi.mocked(getReceivedContactCount).mockResolvedValue(0);
  });

  // renderPage garde un QueryClient pour tout le fichier : le profil d'un
  // test ne doit pas servir au suivant.
  afterEach(() => {
    rendered?.queryClient.clear();
  });

  it("should render the page title in the Helmet", async () => {
    setup();

    await waitFor(() => {
      expect(document.title).toBe("E.N Develop - User Public Profile");
    });
  });

  it("should load the member of the URL", async () => {
    setup();

    await screen.findByText("anna");
    expect(getMember).toHaveBeenCalledWith(
      member.userAccountId,
      expect.any(AbortSignal)
    );
  });

  it("should name the member in the breadcrumb", async () => {
    setup();

    const breadcrumbNav = await screen.findByRole("navigation", {
      name: /breadcrumb/i,
    });
    const activeItem = await within(breadcrumbNav).findByRole("link", {
      name: "Profile of anna",
    });
    expect(activeItem).toHaveAttribute("aria-current", "page");
  });

  it("should keep a generic breadcrumb for a member without username", async () => {
    vi.mocked(getMember).mockResolvedValue(anonymous);
    setup(anonymous.userAccountId);

    await screen.findByText("Member");
    const breadcrumbNav = screen.getByRole("navigation", {
      name: /breadcrumb/i,
    });
    expect(
      within(breadcrumbNav).getByRole("link", { name: "Public profile" })
    ).toHaveAttribute("aria-current", "page");
  });

  it("should show a spinner while the profile loads", async () => {
    vi.mocked(getMember).mockImplementation(() => new Promise(() => {}));
    setup();

    await waitFor(() => {
      expectSpinnerWhileLoading();
    });
  });

  it("should say when the member does not exist", async () => {
    vi.mocked(getMember).mockRejectedValue(
      makeAxiosError(404, "Not Found", {})
    );
    setup();

    expect(
      await screen.findByText("This member does not exist.")
    ).toBeInTheDocument();
  });

  it("should show an error when the profile cannot be loaded", async () => {
    vi.mocked(getMember).mockRejectedValue(
      makeAxiosError(500, "Internal Server Error", {})
    );
    setup();

    expect(
      await screen.findByText("Unable to load this member's profile.")
    ).toBeInTheDocument();
  });

  describe("contact request", () => {
    const signedInAs = (id: string) =>
      vi.mocked(useAuthUser).mockReturnValue({ id, roles: ["ROLE_USER"] });

    it("should offer a signed-in member to add another member", async () => {
      signedInAs(member.userAccountId);
      vi.mocked(getMember).mockResolvedValue(otherMember);
      setup(otherMember.userAccountId);

      expect(
        await screen.findByRole("link", { name: /add as contact/i })
      ).toHaveAttribute(
        "href",
        `/user/contact/add?member=${otherMember.userAccountId}`
      );
    });

    it("should say that the member is already a contact", async () => {
      signedInAs(member.userAccountId);
      vi.mocked(getMember).mockResolvedValue(otherMember);
      vi.mocked(getContacts).mockResolvedValue({
        items: contacts,
        totalItems: 2,
        totalPages: 1,
      });
      setup(otherMember.userAccountId);

      expect(
        await screen.findByRole("link", { name: "In your contacts" })
      ).toHaveAttribute("href", "/user/contact");
      expect(
        screen.queryByRole("link", { name: /add as contact/i })
      ).not.toBeInTheDocument();
    });

    it.each([
      {
        state: "pending",
        request: received[0],
        name: "Answer their request",
        href: "/user/contact?tab=received",
      },
      {
        state: "ignored",
        request: ignored[0],
        name: "See their ignored request",
        href: "/user/contact?tab=ignored",
      },
    ])(
      "should link to the $state request the member sent",
      async ({ request, name, href }) => {
        const author = request.requester.userAccountId;
        signedInAs(member.userAccountId);
        vi.mocked(getMember).mockResolvedValue({
          ...otherMember,
          userAccountId: author,
        });
        vi.mocked(getReceivedContacts).mockResolvedValue({
          items: [...received, ...ignored],
          totalItems: 2,
          totalPages: 1,
        });
        setup(author);

        expect(await screen.findByRole("link", { name })).toHaveAttribute(
          "href",
          href
        );
        expect(getReceivedContacts).toHaveBeenCalledWith(
          { page: 1, itemsPerPage: 100, state: ["asked", "ignored"] },
          expect.any(AbortSignal)
        );
        expect(
          screen.queryByRole("link", { name: /add as contact/i })
        ).not.toBeInTheDocument();
      }
    );

    it("should still offer to add the member when the contacts cannot be read", async () => {
      signedInAs(member.userAccountId);
      vi.mocked(getMember).mockResolvedValue(otherMember);
      vi.mocked(getContacts).mockRejectedValue(new Error("Failed"));
      vi.mocked(getReceivedContacts).mockRejectedValue(new Error("Failed"));
      setup(otherMember.userAccountId);

      expect(
        await screen.findByRole("link", { name: /add as contact/i })
      ).toBeInTheDocument();
    });

    it("should offer to send a message to another member", async () => {
      signedInAs(member.userAccountId);
      vi.mocked(getMember).mockResolvedValue(otherMember);
      setup(otherMember.userAccountId);

      expect(
        await screen.findByRole("link", { name: /send a message/i })
      ).toHaveAttribute(
        "href",
        `/user/mailbox/add?to=${otherMember.userAccountId}`
      );
    });

    it("should not offer it on one's own profile", async () => {
      signedInAs(member.userAccountId);
      setup();

      await screen.findByText("anna");
      expect(
        screen.queryByRole("link", { name: /add as contact/i })
      ).not.toBeInTheDocument();
    });

    it("should not offer it to a visitor", async () => {
      vi.mocked(useAuthUser).mockReturnValue(null);
      setup();

      await screen.findByText("anna");
      expect(
        screen.queryByRole("link", { name: /add as contact/i })
      ).not.toBeInTheDocument();
    });
  });
});
