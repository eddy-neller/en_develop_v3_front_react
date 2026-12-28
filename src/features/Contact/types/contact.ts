import type { ApiResponse } from "@/lib/api/apiResponses";

// Un membre d'une demande de contact. `username` vaut `null` tant que son
// pseudo n'est pas arrivé dans service_community.
export type ContactMember = Contact["requester"];

export type ContactState = "asked" | "accepted" | "ignored";

// Une seule demande entre deux membres, quel qu'en soit le sens : `requester`
// l'a envoyée, `recipient` l'a reçue. Acceptée, elle devient un contact.
export interface Contact extends ApiResponse<"GET /community/contacts/{id}"> {
  // Le schéma dit seulement `string`.
  state: ContactState;
}

export type ContactCount =
  ApiResponse<"GET /community/contacts/received/count">;

export interface ContactCreatePayload {
  recipientId: string;
}

// La réponse du destinataire. Ignorée, une demande peut encore être acceptée ;
// acceptée, elle ne change plus.
export interface ContactAnswerPayload {
  state: "accepted" | "ignored";
}

export interface ContactListParams {
  page: number;
  itemsPerPage: number;
  // Un état, ou plusieurs (`state[]=asked&state[]=ignored`).
  state?: ContactState | ContactState[];
}

// Onglets de la page des contacts, gardés dans l'URL (`?tab=received`).
export type ContactTab = "accepted" | "received" | "sent" | "ignored";
