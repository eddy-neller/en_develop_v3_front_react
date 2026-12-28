import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// `ordre` : son rang dans la question, à partir de 0.
export type SurveyAnswer = NonNullable<
  ApiResponse<"GET /community/survey/questions/{id}">["answers"]
>[number];

// `published` ne va qu'à l'administrateur.
export type SurveyQuestionSummary =
  ApiListItem<"GET /community/survey/questions">;

// Une question lue seule porte ses réponses, dans l'ordre d'affichage.
export interface SurveyQuestion extends ApiResponse<"GET /community/survey/questions/{id}"> {
  // Facultatif dans le schéma, mais toujours rempli pour une question seule.
  answers: SurveyAnswer[];
}

export interface SurveyQuestionListParams {
  page: number;
  itemsPerPage: number;
  published: boolean;
  order: { createdAt: "asc" | "desc" };
}
