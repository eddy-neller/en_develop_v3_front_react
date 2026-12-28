// Les pages que la visite ouvre, dans l'ordre de `src/routes.tsx`. Données
// seules, sans import : `src/routes.test.tsx` les lit aussi, pour refuser une
// route qui n'y est pas.

export type Viewer = "guest" | "member" | "moderator";

export interface TourPage {
  // Chemin complet dans `src/routes.tsx`.
  readonly route: string;
  // Adresse ouverte ; `{site}` est remplacé par un id lu dans l'API (`ids.ts`).
  readonly to?: string;
  // Un modérateur voit des actions en plus. Visiteur seul par défaut.
  readonly viewers?: readonly Viewer[];
  // `state` de navigation, pour les pages atteintes depuis une autre.
  readonly state?: Record<string, string>;
}

const MEMBER = ["member"] as const;
const MODERATOR = ["moderator"] as const;
const GUEST_AND_MODERATOR = ["guest", "moderator"] as const;
const EMAIL_STATE = { email: "visite@example.com" };

export const PAGES: readonly TourPage[] = [
  { route: "/" },
  { route: "/about" },
  { route: "/contact" },
  { route: "/public-profile/:id", to: "/public-profile/{member}" },

  { route: "/products" },
  { route: "/products/:id", to: "/products/{product}" },

  { route: "/guestbook", viewers: GUEST_AND_MODERATOR },
  { route: "/guestbook/add" },
  { route: "/portfolio" },
  { route: "/portfolio/:id", to: "/portfolio/{site}" },
  { route: "/gallery" },
  { route: "/jukebox" },
  { route: "/survey" },

  { route: "/news" },
  {
    route: "/news/:id",
    to: "/news/{article}",
    viewers: GUEST_AND_MODERATOR,
  },
  { route: "/news/:id/add", to: "/news/{article}/add", viewers: MEMBER },
  {
    // Réservé à l'auteur et aux modérateurs.
    route: "/news/:id/edit/:commentId",
    to: "/news/{article}/edit/{comment}",
    viewers: MODERATOR,
  },

  { route: "/forum" },
  {
    route: "/forum/category/:id",
    to: "/forum/category/{category}",
    viewers: GUEST_AND_MODERATOR,
  },
  {
    route: "/forum/topic/:id",
    to: "/forum/topic/{topic}",
    viewers: GUEST_AND_MODERATOR,
  },
  {
    route: "/forum/category/:id/add",
    to: "/forum/category/{category}/add",
    viewers: MEMBER,
  },
  {
    route: "/forum/category/:id/edit/:topicId",
    to: "/forum/category/{category}/edit/{topic}",
    viewers: MODERATOR,
  },
  {
    route: "/forum/topic/:id/add",
    to: "/forum/topic/{topic}/add",
    viewers: MEMBER,
  },
  {
    route: "/forum/topic/:id/edit/:postId",
    to: "/forum/topic/{topic}/edit/{post}",
    viewers: MODERATOR,
  },

  { route: "/partner" },
  { route: "/partner/:id", to: "/partner/{partner}" },
  { route: "/partner/add", viewers: MEMBER },

  { route: "/register" },
  { route: "/register/success", state: EMAIL_STATE },
  { route: "/register/validation" },
  // Un `state` présent suffit : c'est le signal d'une activation réussie.
  { route: "/register/validation/success", state: {} },
  { route: "/login" },
  { route: "/forgot-password" },
  { route: "/forgot-password/success", state: EMAIL_STATE },
  // Avec un jeton, la page montre son formulaire (la vérification est simulée).
  {
    route: "/forgot-password/reset",
    to: "/forgot-password/reset?token=visite",
  },

  { route: "/cart", viewers: MEMBER },
  { route: "/user", viewers: ["member", "moderator"] },
  { route: "/user/profile", viewers: MEMBER },
  { route: "/user/password", viewers: MEMBER },
  { route: "/user/avatar", viewers: MEMBER },
  { route: "/user/userbar", viewers: MEMBER },
  { route: "/user/addresses", viewers: MEMBER },
  { route: "/user/mailbox", viewers: MEMBER },
  { route: "/user/mailbox/add", viewers: MEMBER },
  {
    route: "/user/mailbox/answer/:id",
    to: "/user/mailbox/answer/{message}",
    viewers: MEMBER,
  },
  {
    route: "/user/mailbox/:id",
    to: "/user/mailbox/{message}",
    viewers: MEMBER,
  },
  { route: "/user/contact", viewers: MEMBER },
  { route: "/user/contact/add", viewers: MEMBER },

  { route: "/*", to: "/page-inconnue" },
];

// Pages fermées aux visiteurs : ils doivent être renvoyés à la connexion.
export const MEMBER_ROUTES: readonly string[] = PAGES.filter(
  ({ viewers }) => viewers && !viewers.includes("guest")
).map(({ route }) => route);

// Routes sans page à visiter.
export const REDIRECTS: readonly string[] = ["/user/edit-profile"];
