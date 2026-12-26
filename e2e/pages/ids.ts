import { readFileSync } from "node:fs";
import type { APIRequestContext } from "@playwright/test";
import { isRecord, readStringField } from "@/lib/utils/typeGuards";
import { STORAGE_STATE } from "../support/env";
import { AUTH_KEY } from "../support/fixtures";

// Ids réels, lus dans l'API : les fixtures du back peuvent être rechargées sans
// casser la visite. Un id absent (boîte vide…) fait passer la page.
export type TourIds = Partial<Record<string, string>>;

const memberToken = (): string => {
  const state = JSON.parse(readFileSync(STORAGE_STATE.member, "utf8")) as {
    origins: { localStorage: { name: string; value: string }[] }[];
  };
  return (
    state.origins
      .flatMap((origin) => origin.localStorage)
      .find((item) => item.name === AUTH_KEY)?.value ?? ""
  );
};

export const readTourIds = async (
  request: APIRequestContext
): Promise<TourIds> => {
  const list = async (path: string, headers: Record<string, string> = {}) => {
    const response = await request.get(`/api${path}`, {
      headers: { Accept: "application/json", ...headers },
    });
    const body: unknown = response.ok() ? await response.json() : [];
    return Array.isArray(body) ? body.filter(isRecord) : [];
  };
  const id = (item: Record<string, unknown> | undefined) =>
    readStringField(item, "id");

  const [sites, partners, products, articles, topics, messages] =
    await Promise.all([
      list("/community/sites"),
      list("/community/partners"),
      list("/shop/products"),
      list("/community/news/articles"),
      list("/community/forum/topics"),
      list("/community/mailbox/received", {
        Authorization: `Bearer ${memberToken()}`,
      }),
    ]);

  // Une discussion ouverte, avec des réponses ; un article commenté.
  const isPositive = (value: unknown) => typeof value === "number" && value > 1;
  const topic = topics.find((item) => !item.closed && isPositive(item.nbPost));
  const article = articles.find((item) => isPositive(item.nbComment));
  const [posts, comments] = await Promise.all([
    list(`/community/forum/posts?topic=${id(topic) ?? ""}`),
    list(`/community/news/comments?article=${id(article) ?? ""}`),
  ]);

  return {
    site: id(sites[0]),
    partner: id(partners[0]),
    product: id(products[0]),
    article: id(article),
    comment: id(comments[0]),
    topic: id(topic),
    category: readStringField(topic, "categoryId"),
    post: id(posts.at(-1)),
    member: readStringField(topic?.member, "userAccountId"),
    // Un ancien membre n'a plus de boîte : on ne peut pas lui répondre.
    message: id(messages.find((item) => isRecord(item.sender))),
  };
};
