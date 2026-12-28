// Écrit par `npm run api:schema` : ne pas modifier. Voir docs/api-schema.md.

interface AuthItem {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
}

interface MeItem {
  id: string;
  firstname?: string | null;
  lastname?: string | null;
  username: string;
  email: string;
  roles: string[];
  status: number;
  avatarUrl?: string | null;
  lastVisit: string;
  nbLogin: number;
  createdAt: string;
  updatedAt: string;
}

interface MeAvatarItem {
  avatarUrl?: string | null;
}

interface OnboardingItem {
  id: string;
  firstname?: string | null;
  lastname?: string | null;
  username: string;
  email: string;
  roles: string[];
  status: number;
  avatarUrl?: string | null;
  lastVisit: string;
  nbLogin: number;
  createdAt: string;
  updatedAt: string;
}

interface UserManagementCol {
  id: string;
  firstname?: string | null;
  lastname?: string | null;
  username: string;
  email: string;
  roles: string[];
  status: number;
  avatarUrl?: string | null;
  lastVisit: string;
  createdAt: string;
  updatedAt: string;
}

interface UserManagementItem {
  id: string;
  firstname?: string | null;
  lastname?: string | null;
  username: string;
  email: string;
  roles: string[];
  status: number;
  avatarUrl?: string | null;
  lastVisit: string;
  nbLogin: number;
  createdAt: string;
  updatedAt: string;
}

interface UserAvatarItem {
  avatarUrl?: string | null;
}

interface ShopAddressCol {
  id: string;
  name: string;
  firstname: string;
  lastname: string;
  company?: string | null;
  address: string;
  zip: string;
  city: string;
  country: string;
  phone: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ShopAddressItem {
  id: string;
  name: string;
  firstname: string;
  lastname: string;
  company?: string | null;
  address: string;
  zip: string;
  city: string;
  country: string;
  phone: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ShopCartItem {
  id?: string | null;
  items: CartLineOutputShopCartItem[];
  totalQuantity: number;
  subtotal: number;
  currency: string;
  createdAt?: string | null;
  updatedAt?: string | null;
}

interface CartLineOutputShopCartItem {
  id: string;
  productId: string;
  productTitle: string;
  productSlug: string;
  imageUrl?: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

interface ShopCategoryCol {
  id: string;
  title: string;
  nbProduct: number;
  slug: string;
  level: number;
  hasChildren: boolean;
  createdAt: string;
}

interface ShopCategoryItem {
  id: string;
  title: string;
  description?: string | null;
  nbProduct: number;
  slug: string;
  parent?: ShopCategoryItem | null;
  children?: ShopCategoryItem[];
  level: number;
  hasChildren: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ShopCustomerCol {
  id: string;
  userAccountId: string;
  status: number;
  accountDeleted: boolean;
  createdAt: string;
}

interface ShopCustomerItem {
  id: string;
  userAccountId: string;
  status: number;
  accountDeleted: boolean;
  nbAddress: number;
  addresses: ShopAddressShopCustomerItem[];
  createdAt: string;
  updatedAt: string;
}

interface ShopAddressShopCustomerItem {
  id: string;
  name: string;
  firstname: string;
  lastname: string;
  company?: string | null;
  address: string;
  zip: string;
  city: string;
  country: string;
  phone: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ShopProductCol {
  id: string;
  title: string;
  price: number;
  slug: string;
  imageUrl?: string | null;
  category?: ShopCategoryShopProductCol;
  createdAt: string;
}

interface ShopCategoryShopProductCol {
  id: string;
  title: string;
}

interface ShopProductItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  slug: string;
  imageUrl?: string | null;
  category?: ShopCategoryShopProductItem;
  createdAt: string;
  updatedAt: string;
}

interface ShopCategoryShopProductItem {
  id: string;
  title: string;
  nbProduct: number;
  level: number;
}

interface CommunityMemberCol {
  userAccountId: string;
  username?: string | null;
  city?: string | null;
  hobbies?: string | null;
  job?: string | null;
  quote?: string | null;
  signature?: string | null;
  website?: string | null;
  userbarUrl?: string | null;
  nbForumPost: number;
  createdAt: string;
  updatedAt: string;
}

interface CommunityMemberItem {
  userAccountId: string;
  username?: string | null;
  city?: string | null;
  hobbies?: string | null;
  job?: string | null;
  quote?: string | null;
  signature?: string | null;
  website?: string | null;
  userbarUrl?: string | null;
  nbForumPost: number;
  createdAt: string;
  updatedAt: string;
}

interface ContactCol {
  id: string;
  state: string;
  requester: { userAccountId: string; username: string | null };
  recipient: { userAccountId: string; username: string | null };
  createdAt: string;
  updatedAt: string;
}

interface ContactItem {
  id: string;
  state: string;
  requester: { userAccountId: string; username: string | null };
  recipient: { userAccountId: string; username: string | null };
  createdAt: string;
  updatedAt: string;
}

interface ContactCountItem {
  count: number;
}

interface ForumCategoryCol {
  id: string;
  parentId?: string | null;
  name: string;
  slug: string;
  description?: string | null;
  position: number;
  nbTopic: number;
  nbPost: number;
  nbTopicTotal: number;
  nbPostTotal: number;
  lastPost?: {
    createdAt: string;
    id: string;
    member: { userAccountId: string; username: string | null } | null;
    topicId: string;
    topicTitle: string;
  } | null;
  children: {
    description: string | null;
    id: string;
    lastPost: {
      createdAt: string;
      id: string;
      member: { userAccountId: string; username: string | null } | null;
      topicId: string;
      topicTitle: string;
    } | null;
    name: string;
    nbPost: number;
    nbTopic: number;
    position: number;
    slug: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

interface ForumCategoryItem {
  id: string;
  parentId?: string | null;
  name: string;
  slug: string;
  description?: string | null;
  position: number;
  nbTopic: number;
  nbPost: number;
  nbTopicTotal: number;
  nbPostTotal: number;
  lastPost?: {
    createdAt: string;
    id: string;
    member: { userAccountId: string; username: string | null } | null;
    topicId: string;
    topicTitle: string;
  } | null;
  children: {
    description: string | null;
    id: string;
    lastPost: {
      createdAt: string;
      id: string;
      member: { userAccountId: string; username: string | null } | null;
      topicId: string;
      topicTitle: string;
    } | null;
    name: string;
    nbPost: number;
    nbTopic: number;
    position: number;
    slug: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

interface ForumPostCol {
  id: string;
  topicId: string;
  content: string;
  initial: boolean;
  member?: {
    nbPost: number | null;
    quote: string | null;
    signature: string | null;
    userAccountId: string;
    userbarUrl: string | null;
    username: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface ForumPostItem {
  id: string;
  topicId: string;
  content: string;
  initial: boolean;
  member?: {
    nbPost: number | null;
    quote: string | null;
    signature: string | null;
    userAccountId: string;
    userbarUrl: string | null;
    username: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface ForumTopicCol {
  id: string;
  categoryId: string;
  title: string;
  slug: string;
  pinned: boolean;
  closed: boolean;
  nbPost: number;
  nbView: number;
  member?: { userAccountId: string; username: string | null } | null;
  lastPost?: {
    createdAt: string;
    id: string;
    member: { userAccountId: string; username: string | null } | null;
  } | null;
  initialPost?: {
    content: string;
    createdAt: string;
    id: string;
    member: {
      nbPost: number | null;
      quote: string | null;
      signature: string | null;
      userAccountId: string;
      userbarUrl: string | null;
      username: string | null;
    } | null;
    updatedAt: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface ForumTopicItem {
  id: string;
  categoryId: string;
  title: string;
  slug: string;
  pinned: boolean;
  closed: boolean;
  nbPost: number;
  nbView: number;
  member?: { userAccountId: string; username: string | null } | null;
  lastPost?: {
    createdAt: string;
    id: string;
    member: { userAccountId: string; username: string | null } | null;
  } | null;
  initialPost?: {
    content: string;
    createdAt: string;
    id: string;
    member: {
      nbPost: number | null;
      quote: string | null;
      signature: string | null;
      userAccountId: string;
      userbarUrl: string | null;
      username: string | null;
    } | null;
    updatedAt: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface ForumTopicModerationItem {
  count: number;
  topics: ForumTopicForumTopicModerationItem[];
}

interface ForumTopicForumTopicModerationItem {
  id: string;
  categoryId: string;
  title: string;
  slug: string;
  pinned: boolean;
  closed: boolean;
  nbPost: number;
  nbView: number;
  member?: { userAccountId: string; username: string | null } | null;
  lastPost?: {
    createdAt: string;
    id: string;
    member: { userAccountId: string; username: string | null } | null;
  } | null;
  initialPost?: {
    content: string;
    createdAt: string;
    id: string;
    member: {
      nbPost: number | null;
      quote: string | null;
      signature: string | null;
      userAccountId: string;
      userbarUrl: string | null;
      username: string | null;
    } | null;
    updatedAt: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface GalleryCategoryCol {
  id: string;
  title: string;
  slug: string;
  parentId?: string | null;
  level: number;
  nbImage: number;
  nbImageTotal: number;
  hasChildren: boolean;
  nbChildren: number;
  createdAt: string;
}

interface GalleryCategoryItem {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  parentId?: string | null;
  level: number;
  nbImage: number;
  nbImageTotal: number;
  hasChildren: boolean;
  nbChildren: number;
  ancestors: { id: string; slug: string; title: string }[];
  children: { id: string; slug: string; title: string }[];
  createdAt: string;
  updatedAt: string;
}

interface GalleryImageCol {
  id: string;
  categoryId: string;
  imageUrl: string;
  width: number;
  height: number;
  weight: number;
  nbView: number;
  createdAt: string;
}

interface GalleryImageItem {
  id: string;
  categoryId: string;
  imageUrl: string;
  width: number;
  height: number;
  weight: number;
  nbView: number;
  createdAt: string;
  updatedAt: string;
}

interface GuestbookSignatureCol {
  id: string;
  auteur: string;
  message: string;
  createdAt: string;
}

interface GuestbookSignatureItem {
  id: string;
  auteur: string;
  message: string;
  createdAt: string;
  updatedAt: string;
}

interface JukeboxCategoryCol {
  id: string;
  title: string;
  slug: string;
  parentId?: string | null;
  level: number;
  nbSong: number;
  nbSongTotal: number;
  hasChildren: boolean;
  nbChildren: number;
  createdAt: string;
}

interface JukeboxCategoryItem {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  parentId?: string | null;
  level: number;
  nbSong: number;
  nbSongTotal: number;
  hasChildren: boolean;
  nbChildren: number;
  ancestors: { id: string; slug: string; title: string }[];
  children: { id: string; slug: string; title: string }[];
  createdAt: string;
  updatedAt: string;
}

interface JukeboxSongCol {
  id: string;
  categoryId: string;
  title: string;
  songUrl: string;
  duration: string;
  msDuration: number;
  weight: number;
  nbListen: number;
  createdAt: string;
}

interface JukeboxSongItem {
  id: string;
  categoryId: string;
  title: string;
  songUrl: string;
  duration: string;
  msDuration: number;
  weight: number;
  nbListen: number;
  createdAt: string;
  updatedAt: string;
}

interface MailboxCountItem {
  count: number;
}

interface MailboxModerationItem {
  count: number;
  processedIds: string[];
}

interface MailboxReceivedMessageCol {
  id: string;
  state: string;
  subject: string;
  body: string;
  sender?: { userAccountId: string; username: string | null } | null;
  createdAt: string;
  updatedAt: string;
}

interface MailboxReceivedMessageItem {
  id: string;
  state: string;
  subject: string;
  body: string;
  sender?: { userAccountId: string; username: string | null } | null;
  createdAt: string;
  updatedAt: string;
}

interface MailboxSentMessageCol {
  id: string;
  subject: string;
  body: string;
  recipients: { userAccountId: string; username: string | null }[];
  createdAt: string;
}

interface MailboxSentMessageItem {
  id: string;
  subject: string;
  body: string;
  recipients: { userAccountId: string; username: string | null }[];
  createdAt: string;
}

interface NewsArticleCol {
  id: string;
  title: string;
  slug: string;
  nbComment: number;
  imageUrl?: string | null;
  member?: { userAccountId: string; username: string | null } | null;
  published?: boolean | null;
  createdAt: string;
}

interface NewsArticleItem {
  id: string;
  title: string;
  slug: string;
  content: string;
  nbComment: number;
  imageUrl?: string | null;
  member?: { userAccountId: string; username: string | null } | null;
  published?: boolean | null;
  translations?: Record<string, Record<string, string>> | null;
  createdAt: string;
  updatedAt: string;
}

interface NewsCommentCol {
  id: string;
  articleId: string;
  content: string;
  member?: {
    quote: string | null;
    signature: string | null;
    userAccountId: string;
    userbarUrl: string | null;
    username: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface NewsCommentItem {
  id: string;
  articleId: string;
  content: string;
  member?: {
    quote: string | null;
    signature: string | null;
    userAccountId: string;
    userbarUrl: string | null;
    username: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface PartnerCol {
  id: string;
  title: string;
  slug: string;
  nbClic: number;
  imageUrl?: string | null;
  published?: boolean | null;
  userAccountId?: string | null;
  createdAt: string;
}

interface PartnerItem {
  id: string;
  title: string;
  slug: string;
  url: string;
  description: string;
  nbClic: number;
  imageUrl?: string | null;
  published?: boolean | null;
  userAccountId?: string | null;
  translations?: Record<string, Record<string, string>> | null;
  createdAt: string;
  updatedAt: string;
}

interface PortfolioSiteCol {
  id: string;
  title: string;
  slug: string;
  date: string;
  nbClic: number;
  imageUrl?: string | null;
  published?: boolean;
  createdAt: string;
}

interface PortfolioSiteItem {
  id: string;
  title: string;
  slug: string;
  url: string;
  date: string;
  role: string;
  technologie: string;
  description: string;
  nbClic: number;
  imageUrl?: string | null;
  published?: boolean;
  translations?: Record<string, Record<string, string>>;
  createdAt: string;
  updatedAt: string;
}

interface SurveyAnswerCol {
  id: string;
  title: string;
  nbVote: number;
  ordre: number;
  questionId: string;
}

interface SurveyQuestionCol {
  id: string;
  title: string;
  slug: string;
  nbAnswer: number;
  nbVote: number;
  published?: boolean | null;
  createdAt: string;
}

interface SurveyQuestionItem {
  id: string;
  title: string;
  slug: string;
  nbAnswer: number;
  nbVote: number;
  published?: boolean | null;
  answers?:
    { id: string; nbVote: number; ordre: number; title: string }[] | null;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponses {
  "POST /auth/login": AuthItem;
  "POST /auth/token/refresh": AuthItem;
  "GET /users/me": MeItem;
  "POST /users/me/avatar": MeAvatarItem;
  "POST /users/register": OnboardingItem;
  "GET /users": UserManagementCol[];
  "POST /users": UserManagementItem;
  "GET /users/{id}": UserManagementItem;
  "PATCH /users/{id}": UserManagementItem;
  "POST /users/{id}/avatar": UserAvatarItem;
  "GET /shop/me/addresses": ShopAddressCol[];
  "POST /shop/me/addresses": ShopAddressItem;
  "GET /shop/me/addresses/{id}": ShopAddressItem;
  "PATCH /shop/me/addresses/{id}": ShopAddressItem;
  "POST /shop/me/addresses/{id}/default": ShopAddressItem;
  "GET /shop/me/cart": ShopCartItem;
  "POST /shop/me/cart/items": ShopCartItem;
  "PATCH /shop/me/cart/items/{productId}": ShopCartItem;
  "GET /shop/categories": ShopCategoryCol[];
  "POST /shop/categories": ShopCategoryItem;
  "GET /shop/categories/{id}": ShopCategoryItem;
  "PATCH /shop/categories/{id}": ShopCategoryItem;
  "GET /shop/customers": ShopCustomerCol[];
  "POST /shop/customers": ShopCustomerItem;
  "GET /shop/customers/{id}": ShopCustomerItem;
  "PATCH /shop/customers/{id}": ShopCustomerItem;
  "GET /shop/products": ShopProductCol[];
  "POST /shop/products": ShopProductItem;
  "GET /shop/products/{id}": ShopProductItem;
  "PATCH /shop/products/{id}": ShopProductItem;
  "POST /shop/products/{id}/image": ShopProductItem;
  "GET /community/members": CommunityMemberCol[];
  "GET /community/members/me": CommunityMemberItem;
  "PATCH /community/members/me": CommunityMemberItem;
  "POST /community/members/me/userbar": CommunityMemberItem;
  "GET /community/members/others": CommunityMemberCol[];
  "GET /community/members/{userAccountId}": CommunityMemberItem;
  "PATCH /community/members/{userAccountId}": CommunityMemberItem;
  "POST /community/members/{userAccountId}/userbar": CommunityMemberItem;
  "GET /community/contacts": ContactCol[];
  "POST /community/contacts": ContactItem;
  "GET /community/contacts/received": ContactCol[];
  "GET /community/contacts/sent": ContactCol[];
  "GET /community/contacts/with/{userAccountId}": ContactCol[];
  "GET /community/contacts/{id}": ContactItem;
  "PATCH /community/contacts/{id}": ContactItem;
  "GET /community/contacts/received/count": ContactCountItem;
  "GET /community/forum/categories": ForumCategoryCol[];
  "POST /community/forum/categories": ForumCategoryItem;
  "GET /community/forum/categories/{id}": ForumCategoryItem;
  "PATCH /community/forum/categories/{id}": ForumCategoryItem;
  "GET /community/forum/posts": ForumPostCol[];
  "POST /community/forum/posts": ForumPostItem;
  "GET /community/forum/posts/{id}": ForumPostItem;
  "PATCH /community/forum/posts/{id}": ForumPostItem;
  "GET /community/forum/topics": ForumTopicCol[];
  "POST /community/forum/topics": ForumTopicItem;
  "GET /community/forum/topics/{id}": ForumTopicItem;
  "PATCH /community/forum/topics/{id}": ForumTopicItem;
  "PATCH /community/forum/topics/{id}/move": ForumTopicItem;
  "POST /community/forum/topics/moderate": ForumTopicModerationItem;
  "GET /community/gallery/categories": GalleryCategoryCol[];
  "POST /community/gallery/categories": GalleryCategoryItem;
  "GET /community/gallery/categories/{id}": GalleryCategoryItem;
  "PATCH /community/gallery/categories/{id}": GalleryCategoryItem;
  "GET /community/gallery/images": GalleryImageCol[];
  "POST /community/gallery/images": GalleryImageItem;
  "GET /community/gallery/images/{id}": GalleryImageItem;
  "PATCH /community/gallery/images/{id}": GalleryImageItem;
  "POST /community/gallery/images/{id}/image": GalleryImageItem;
  "GET /community/signatures": GuestbookSignatureCol[];
  "POST /community/signatures": GuestbookSignatureItem;
  "GET /community/signatures/{id}": GuestbookSignatureItem;
  "PATCH /community/signatures/{id}": GuestbookSignatureItem;
  "GET /community/jukebox/categories": JukeboxCategoryCol[];
  "POST /community/jukebox/categories": JukeboxCategoryItem;
  "GET /community/jukebox/categories/{id}": JukeboxCategoryItem;
  "PATCH /community/jukebox/categories/{id}": JukeboxCategoryItem;
  "GET /community/jukebox/categories/{id}/songs": JukeboxSongCol[];
  "GET /community/jukebox/songs": JukeboxSongCol[];
  "POST /community/jukebox/songs": JukeboxSongItem;
  "GET /community/jukebox/songs/{id}": JukeboxSongItem;
  "PATCH /community/jukebox/songs/{id}": JukeboxSongItem;
  "POST /community/jukebox/songs/{id}/audio": JukeboxSongItem;
  "GET /community/mailbox/received/count": MailboxCountItem;
  "POST /community/mailbox/received/moderate": MailboxModerationItem;
  "GET /community/mailbox/received": MailboxReceivedMessageCol[];
  "GET /community/mailbox/received/{id}": MailboxReceivedMessageItem;
  "PATCH /community/mailbox/received/{id}": MailboxReceivedMessageItem;
  "GET /community/mailbox/sent": MailboxSentMessageCol[];
  "POST /community/mailbox/sent": MailboxSentMessageItem;
  "GET /community/mailbox/sent/{id}": MailboxSentMessageItem;
  "GET /community/news/articles": NewsArticleCol[];
  "POST /community/news/articles": NewsArticleItem;
  "GET /community/news/articles/{id}": NewsArticleItem;
  "PATCH /community/news/articles/{id}": NewsArticleItem;
  "POST /community/news/articles/{id}/image": NewsArticleItem;
  "GET /community/news/comments": NewsCommentCol[];
  "POST /community/news/comments": NewsCommentItem;
  "GET /community/news/comments/{id}": NewsCommentItem;
  "PATCH /community/news/comments/{id}": NewsCommentItem;
  "GET /community/partners": PartnerCol[];
  "POST /community/partners": PartnerItem;
  "GET /community/partners/{id}": PartnerItem;
  "PATCH /community/partners/{id}": PartnerItem;
  "POST /community/partners/{id}/image": PartnerItem;
  "GET /community/sites": PortfolioSiteCol[];
  "POST /community/sites": PortfolioSiteItem;
  "GET /community/sites/{id}": PortfolioSiteItem;
  "PATCH /community/sites/{id}": PortfolioSiteItem;
  "POST /community/sites/{id}/image": PortfolioSiteItem;
  "GET /community/survey/answers": SurveyAnswerCol[];
  "GET /community/survey/questions": SurveyQuestionCol[];
  "POST /community/survey/questions": SurveyQuestionItem;
  "GET /community/survey/questions/{id}": SurveyQuestionItem;
  "PATCH /community/survey/questions/{id}": SurveyQuestionItem;
}

// La réponse d'une requête : `ApiResponse<"GET /users/me">`.
export type ApiResponse<Request extends keyof ApiResponses> =
  ApiResponses[Request];

type ListRequest = {
  [Request in keyof ApiResponses]: ApiResponses[Request] extends unknown[]
    ? Request
    : never;
}[keyof ApiResponses];

// Un élément d'une liste : `ApiListItem<"GET /shop/products">`.
export type ApiListItem<Request extends ListRequest> =
  ApiResponses[Request][number];
