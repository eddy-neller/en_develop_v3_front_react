import { vi } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";
import rawContacts from "@/features/Contact/__tests__/fixtures/contacts.json";
import type { Contact } from "@/features/Contact/types/contact";
import {
  addContact,
  answerContact,
  deleteContact,
  getContacts,
  getContactWith,
  getReceivedContactCount,
  getReceivedContacts,
  getSentContacts,
} from "@/features/Contact/lib/api/contacts";

vi.mock("@/lib/api/httpClient", () => ({
  default: {
    delete: vi.fn(),
    get: vi.fn(),
    patch: vi.fn(),
    post: vi.fn(),
  },
}));

const contacts = rawContacts as Contact[];
const contact = contacts[0];
const memberId = contact.recipient.userAccountId;

describe("contact api", () => {
  it.each([
    { list: "contacts", load: getContacts, url: "/community/contacts" },
    {
      list: "received requests",
      load: getReceivedContacts,
      url: "/community/contacts/received",
    },
    {
      list: "sent requests",
      load: getSentContacts,
      url: "/community/contacts/sent",
    },
  ])("should load a page of $list with its totals", async ({ load, url }) => {
    vi.mocked(httpClient.get).mockResolvedValueOnce(
      makeAxiosResponse(contacts, 200, "OK", {
        "x-total-count": "20",
        "x-total-pages": "2",
      })
    );
    const params = { page: 2, itemsPerPage: 12 };

    const result = await load(params);

    expect(httpClient.get).toHaveBeenCalledWith(url, {
      params,
      signal: undefined,
    });
    expect(result).toEqual({ items: contacts, totalItems: 20, totalPages: 2 });
  });

  it("should load the request that links a member to another one", async () => {
    vi.mocked(httpClient.get).mockResolvedValueOnce(
      makeAxiosResponse([contact])
    );

    const result = await getContactWith(memberId);

    expect(httpClient.get).toHaveBeenCalledWith(
      `/community/contacts/with/${memberId}`,
      { signal: undefined }
    );
    expect(result).toEqual(contact);
  });

  it("should return null when nothing links the members", async () => {
    vi.mocked(httpClient.get).mockResolvedValueOnce(makeAxiosResponse([]));

    expect(await getContactWith(memberId)).toBeNull();
  });

  it("should count the requests awaiting an answer", async () => {
    vi.mocked(httpClient.get).mockResolvedValueOnce(
      makeAxiosResponse({ count: 3 })
    );

    expect(await getReceivedContactCount()).toBe(3);
    expect(httpClient.get).toHaveBeenCalledWith(
      "/community/contacts/received/count",
      { signal: undefined }
    );
  });

  it("should send a request", async () => {
    vi.mocked(httpClient.post).mockResolvedValueOnce(
      makeAxiosResponse(contact, 201)
    );

    expect(await addContact({ recipientId: memberId })).toEqual(contact);
    expect(httpClient.post).toHaveBeenCalledWith("/community/contacts", {
      recipientId: memberId,
    });
  });

  it("should answer a request as a merge patch", async () => {
    vi.mocked(httpClient.patch).mockResolvedValueOnce(
      makeAxiosResponse(contact)
    );

    expect(await answerContact(contact.id, { state: "accepted" })).toEqual(
      contact
    );
    expect(httpClient.patch).toHaveBeenCalledWith(
      `/community/contacts/${contact.id}`,
      { state: "accepted" },
      { headers: { "Content-Type": "application/merge-patch+json" } }
    );
  });

  it("should delete a request", async () => {
    vi.mocked(httpClient.delete).mockResolvedValueOnce(
      makeAxiosResponse(undefined, 204)
    );

    await deleteContact(contact.id);

    expect(httpClient.delete).toHaveBeenCalledWith(
      `/community/contacts/${contact.id}`
    );
  });
});
