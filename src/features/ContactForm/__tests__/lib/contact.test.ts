import { vi, type Mock } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";

vi.mock("@/lib/api/httpClient", () => ({ default: { post: vi.fn() } }));

import { sendEmail } from "@/features/ContactForm/lib/api/contact";

const mockPost = httpClient.post as Mock;

describe("contact form API", () => {
  it("should send the message", async () => {
    mockPost.mockResolvedValueOnce(makeAxiosResponse(null, 204));
    const payload = {
      name: "Anna",
      email: "anna@example.com",
      subject: "A question",
      message: "Hello, I have a question.",
    };

    await expect(sendEmail(payload)).resolves.toBeUndefined();
    expect(mockPost).toHaveBeenCalledWith("/community/send-mail", payload);
  });
});
