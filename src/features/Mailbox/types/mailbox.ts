import type { ApiResponse } from "@/lib/api/apiResponses";

// Un membre de la messagerie. `username` vaut `null` tant que son pseudo
// n'est pas arrivé dans service_community.
export type MailboxMember = SentMessage["recipients"][number];

// `deleted` est la corbeille : le message y reste jusqu'à sa suppression.
export type MessageState = "unread" | "read" | "archived" | "deleted";

// La copie d'un message dans la boîte de son destinataire. `sender` est absent
// quand le compte de l'auteur a été supprimé.
export interface ReceivedMessage extends ApiResponse<"GET /community/mailbox/received/{id}"> {
  // Le schéma dit seulement `string`.
  state: MessageState;
}

export type SentMessage = ApiResponse<"POST /community/mailbox/sent">;

export type MessageCount = ApiResponse<"GET /community/mailbox/received/count">;

export interface SentMessageCreatePayload {
  recipientIds: string[];
  subject: string;
  body: string;
}

export interface ReceivedMessageStatePayload {
  state: MessageState;
}

export interface ReceivedMessageModerationPayload {
  state: MessageState;
  messages: string[];
}

export interface ReceivedMessageListParams {
  page: number;
  itemsPerPage: number;
  // Un état, ou plusieurs (`state[]=unread&state[]=read`).
  state?: MessageState | MessageState[];
}

// Onglets de la boîte, gardés dans l'URL (`?tab=archived`).
export type MailboxTab = "inbox" | "archived" | "deleted";
