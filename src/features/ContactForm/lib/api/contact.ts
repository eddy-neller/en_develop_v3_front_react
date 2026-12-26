import httpClient from "@/lib/api/httpClient";
import type { ContactFormData } from "@/features/ContactForm/schemas/contact";

// service_community répond 204, sans corps.
export const sendEmail = async (data: ContactFormData): Promise<void> => {
  await httpClient.post("/community/send-mail", data);
};
