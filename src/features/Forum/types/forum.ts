import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// Auteur en bref. `username` vaut `null` tant que son profil n'est pas arrivé
// dans le service.
export type ForumMember = NonNullable<ForumTopic["member"]>;

// Auteur sous un message : son profil public et son nombre de messages.
export type ForumPostAuthor = NonNullable<ForumPost["member"]>;

// Dernier message d'une catégorie et de ses sous-catégories.
export type ForumCategoryLastPost = NonNullable<ForumCategory["lastPost"]>;

// Sous-catégorie, comme la renvoie la liste (les thèmes d'en_develop).
export type ForumSubcategory = ForumCategory["children"][number];

// Catégorie : une racine ou une sous-catégorie d'une racine (deux niveaux).
// Les compteurs `nbTopic`/`nbPost` sont ceux de la catégorie seule ;
// `nbTopicTotal`/`nbPostTotal` et `lastPost` comptent ses sous-catégories.
export type ForumCategory = ApiListItem<"GET /community/forum/categories">;

// `nbPost` compte le message initial, `initialPost` est absent des listes, et
// `member` l'est une fois le compte de l'auteur supprimé.
export type ForumTopic = ApiResponse<"GET /community/forum/topics/{id}">;

// `initial` : le message qui ouvre le sujet, qui ne se supprime pas.
export type ForumPost = ApiResponse<"GET /community/forum/posts/{id}">;

export interface ForumTopicCreatePayload {
  categoryId: string;
  title: string;
  content: string;
}

// Un champ absent ne change rien ; `content` est le message initial.
export interface ForumTopicUpdatePayload {
  title?: string;
  content?: string;
}

export interface ForumTopicMovePayload {
  categoryId: string;
}

export type ForumTopicModerationAction = "open" | "close" | "pin" | "unpin";

export interface ForumTopicModerationPayload {
  action: ForumTopicModerationAction;
  topics: string[];
}

export interface ForumPostCreatePayload {
  topicId: string;
  content: string;
}

export interface ForumPostUpdatePayload {
  content: string;
}

export interface ForumTopicListParams {
  category: string;
  page: number;
  itemsPerPage: number;
}

export interface ForumPostListParams {
  topic: string;
  page: number;
  itemsPerPage: number;
}
