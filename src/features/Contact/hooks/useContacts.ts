import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthUser } from "@/features/Auth/hooks/useAuthSession";
import {
  addContact,
  answerContact,
  deleteContact,
  getContacts,
  getReceivedContactCount,
  getReceivedContacts,
  getSentContacts,
} from "@/features/Contact/lib/api/contacts";
import type {
  ContactAnswerPayload,
  ContactCreatePayload,
  ContactListParams,
  ContactTab,
} from "@/features/Contact/types/contact";
import { contactKeys } from "@/lib/utils/queryKeys";

export const CONTACTS_PER_PAGE = 12;
// Le plus que l'API donne en une page.
export const MAX_CONTACTS_PER_PAGE = 100;
// Le compteur de la navigation se relit toutes les 30 s, comme sur en_develop.
export const CONTACT_COUNT_INTERVAL = 30_000;

// Paramètres de chaque onglet. Les demandes reçues sont celles qui attendent
// une réponse ; les envoyées, celles encore ouvertes, en attente ou ignorées,
// comme sur en_develop : acceptée, une demande est devenue un contact. Les
// ignorées sont celles que le membre a reçues et peut encore accepter.
const tabParams = (tab: ContactTab, page: number): ContactListParams => {
  const params = { page, itemsPerPage: CONTACTS_PER_PAGE };

  if (tab === "received") return { ...params, state: "asked" };
  if (tab === "sent") return { ...params, state: ["asked", "ignored"] };
  if (tab === "ignored") return { ...params, state: "ignored" };
  return params;
};

const TAB_FETCHERS = {
  accepted: getContacts,
  received: getReceivedContacts,
  sent: getSentContacts,
  ignored: getReceivedContacts,
} as const;

export const useContacts = (tab: ContactTab, page: number) => {
  const userId = useAuthUser()?.id;
  const params = tabParams(tab, page);

  return useQuery({
    queryKey: contactKeys.list(userId, tab, params),
    queryFn: ({ signal }) => TAB_FETCHERS[tab](params, signal),
    enabled: !!userId,
    // Le compteur annonce une nouvelle demande : la liste ouverte ensuite doit
    // la montrer.
    staleTime: 0,
  });
};

const FIRST_LARGEST_PAGE = { page: 1, itemsPerPage: MAX_CONTACTS_PER_PAGE };
const UNACCEPTED_REQUESTS: ContactListParams = {
  ...FIRST_LARGEST_PAGE,
  state: ["asked", "ignored"],
};

// L'onglet où se trouve déjà ce membre : un contact, ou une demande qu'il a
// envoyée, en attente ou ignorée. L'API ne le dit pas pour un seul membre : on
// lit la plus grande page. Au-delà, l'envoi d'une demande dit pourquoi il est
// refusé.
export const useContactTab = (memberId: string) => {
  const userId = useAuthUser()?.id;

  const contacts = useQuery({
    queryKey: contactKeys.list(userId, "accepted", FIRST_LARGEST_PAGE),
    queryFn: ({ signal }) => getContacts(FIRST_LARGEST_PAGE, signal),
    enabled: !!userId,
  });
  const received = useQuery({
    queryKey: contactKeys.list(userId, "received", UNACCEPTED_REQUESTS),
    queryFn: ({ signal }) => getReceivedContacts(UNACCEPTED_REQUESTS, signal),
    enabled: !!userId,
  });

  const isContact = contacts.data?.items.some(
    ({ requester, recipient }) =>
      requester.userAccountId === memberId ||
      recipient.userAccountId === memberId
  );
  const request = received.data?.items.find(
    ({ requester }) => requester.userAccountId === memberId
  );

  const findTab = (): Exclude<ContactTab, "sent"> | undefined => {
    if (isContact) return "accepted";
    if (request) return request.state === "ignored" ? "ignored" : "received";
    return undefined;
  };
  const tab = findTab();

  return { tab, isPending: !tab && (contacts.isPending || received.isPending) };
};

export const useReceivedContactCount = () => {
  const userId = useAuthUser()?.id;

  return useQuery({
    queryKey: contactKeys.receivedCount(userId),
    queryFn: ({ signal }) => getReceivedContactCount(signal),
    refetchInterval: CONTACT_COUNT_INTERVAL,
    enabled: !!userId,
  });
};

// Une demande change plusieurs onglets et le compteur : on relit tout le
// carnet du membre connecté. Après un refus aussi (`onSettled`) : la demande a
// pu être retirée ou acceptée entre-temps, et sa carte ne doit pas rester.
const useInvalidateContacts = () => {
  const queryClient = useQueryClient();
  const userId = useAuthUser()?.id;

  return () =>
    queryClient.invalidateQueries({ queryKey: contactKeys.mine(userId) });
};

export const useAddContact = () => {
  const invalidate = useInvalidateContacts();

  return useMutation({
    mutationFn: (payload: ContactCreatePayload) => addContact(payload),
    onSettled: invalidate,
  });
};

export const useAnswerContact = () => {
  const invalidate = useInvalidateContacts();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: ContactAnswerPayload;
    }) => answerContact(id, payload),
    onSettled: invalidate,
  });
};

export const useDeleteContact = () => {
  const invalidate = useInvalidateContacts();

  return useMutation({
    mutationFn: (id: string) => deleteContact(id),
    onSettled: invalidate,
  });
};
