import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// `member`, l'auteur, est absent quand son compte a été supprimé ; `published`
// ne va qu'à l'administrateur et à l'auteur.
export type NewsArticleSummary = ApiListItem<"GET /community/news/articles">;

export type NewsArticle = ApiResponse<"GET /community/news/articles/{id}">;

// Auteur d'un commentaire et son profil public.
export type NewsCommentAuthor = NonNullable<NewsComment["member"]>;

export type NewsComment = ApiResponse<"GET /community/news/comments/{id}">;

export interface NewsCommentCreatePayload {
  articleId: string;
  content: string;
}

export interface NewsCommentUpdatePayload {
  content: string;
}

export interface NewsArticleListParams {
  page: number;
  itemsPerPage: number;
  order: { createdAt: "asc" | "desc" };
  published: boolean;
}

export interface NewsCommentListParams {
  article: string;
  page: number;
  itemsPerPage: number;
}
