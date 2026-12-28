import { vi, type Mock } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";
import rawMessage from "@/features/Mailbox/__tests__/fixtures/message.json";
import rawMessages from "@/features/Mailbox/__tests__/fixtures/messages-inbox.json";
import rawSentMessage from "@/features/Mailbox/__tests__/fixtures/sent-message.json";
import type {
  MessageState,
  ReceivedMessage,
  SentMessage,
} from "@/features/Mailbox/types/mailbox";

vi.mock("@/lib/api/httpClient", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

import {
  changeReceivedMessageState,
  deleteReceivedMessage,
  getReceivedMessage,
  getReceivedMessageCount,
  getReceivedMessages,
  moderateReceivedMessages,
  sendMessage,
} from "@/features/Mailbox/lib/api/mailbox";

const mockGet = httpClient.get as Mock;
const mockPost = httpClient.post as Mock;
const mockPatch = httpClient.patch as Mock;
const mockDelete = httpClient.delete as Mock;
const message = rawMessage as ReceivedMessage;
const messages = rawMessages as ReceivedMessage[];
const sentMessage = rawSentMessage as SentMessage;

describe("mailbox API", () => {
  it("should read a page of received messages with its pagination headers", async () => {
    mockGet.mockResolvedValueOnce(
      makeAxiosResponse(messages, 200, "OK", {
        "x-total-count": "32",
        "x-total-pages": "4",
      })
    );
    const state: MessageState[] = ["unread", "read"];
    const params = { page: 2, itemsPerPage: 10, state };
    const { signal } = new AbortController();

    await expect(getReceivedMessages(params, signal)).resolves.toEqual({
      items: messages,
      totalItems: 32,
      totalPages: 4,
    });
    expect(mockGet).toHaveBeenCalledWith("/community/mailbox/received", {
      params,
      signal,
    });
  });

  it("should read a message without changing its state", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(message));

    await expect(getReceivedMessage(message.id)).resolves.toEqual(message);
    expect(mockGet).toHaveBeenCalledWith(
      `/community/mailbox/received/${message.id}`,
      { signal: undefined }
    );
    expect(mockPatch).not.toHaveBeenCalled();
  });

  it("should count the messages of a state", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse({ count: 3 }));

    await expect(getReceivedMessageCount("unread")).resolves.toBe(3);
    expect(mockGet).toHaveBeenCalledWith("/community/mailbox/received/count", {
      params: { state: "unread" },
      signal: undefined,
    });
  });

  it("should count every message when no state is given", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse({ count: 12 }));

    await expect(getReceivedMessageCount()).resolves.toBe(12);
    expect(mockGet).toHaveBeenCalledWith("/community/mailbox/received/count", {
      params: undefined,
      signal: undefined,
    });
  });

  it("should change the state of a message with a merge patch", async () => {
    mockPatch.mockResolvedValueOnce(makeAxiosResponse(message));

    await expect(
      changeReceivedMessageState(message.id, { state: "archived" })
    ).resolves.toEqual(message);
    expect(mockPatch).toHaveBeenCalledWith(
      `/community/mailbox/received/${message.id}`,
      { state: "archived" },
      { headers: { "Content-Type": "application/merge-patch+json" } }
    );
  });

  it("should change the state of several messages at once", async () => {
    mockPost.mockResolvedValueOnce(makeAxiosResponse(null, 204));
    const payload = {
      state: "deleted" as const,
      messages: messages.map(({ id }) => id),
    };

    await moderateReceivedMessages(payload);

    expect(mockPost).toHaveBeenCalledWith(
      "/community/mailbox/received/moderate",
      payload
    );
  });

  it("should delete a message", async () => {
    mockDelete.mockResolvedValueOnce(makeAxiosResponse(null, 204));

    await deleteReceivedMessage(message.id);

    expect(mockDelete).toHaveBeenCalledWith(
      `/community/mailbox/received/${message.id}`
    );
  });

  it("should send a message to its recipients", async () => {
    mockPost.mockResolvedValueOnce(makeAxiosResponse(sentMessage, 201));
    const payload = {
      recipientIds: sentMessage.recipients.map((r) => r.userAccountId),
      subject: sentMessage.subject,
      body: sentMessage.body,
    };

    await expect(sendMessage(payload)).resolves.toEqual(sentMessage);
    expect(mockPost).toHaveBeenCalledWith("/community/mailbox/sent", payload);
  });
});
