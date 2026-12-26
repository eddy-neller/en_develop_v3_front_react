import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from "react";
import { useTranslation } from "react-i18next";
import { UserRound } from "lucide-react";
import ErrorLoadingCard from "@/components/ErrorLoadingCard";
import Spinner from "@/components/Spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOtherMembers } from "@/features/User/hooks/useMember";
import type { CommunityMember } from "@/features/User/types/member";
import { coupeMot, supRepLettre } from "@/lib/utils/helper";

// Assez pour trouver un membre d'un coup d'œil ; au-delà, on affine la
// recherche plutôt que de feuilleter.
export const MEMBER_PICKER_SIZE = 10;
// La recherche part quand la saisie se pose, pas à chaque touche.
export const MEMBER_SEARCH_DELAY_MS = 300;

interface MemberResultsProps {
  readonly q: string;
  readonly onPick: (member: CommunityMember) => void;
  readonly isDisabled?: (member: CommunityMember) => boolean;
}

function MemberResults({ q, onPick, isDisabled }: MemberResultsProps) {
  const { t } = useTranslation("user");
  const members = useOtherMembers({
    q,
    page: 1,
    itemsPerPage: MEMBER_PICKER_SIZE,
  });

  if (members.isPending) return <Spinner loading />;
  if (members.isError) {
    return <ErrorLoadingCard message={t("memberPicker.loadError")} />;
  }
  if (members.data.items.length === 0) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        {q ? t("memberPicker.noMatch") : t("memberPicker.empty")}
      </p>
    );
  }

  const hidden = members.data.totalItems - members.data.items.length;

  return (
    <>
      <ul aria-label={t("memberPicker.list")} className="flex flex-col gap-1">
        {members.data.items.map((member) => (
          <li key={member.userAccountId}>
            <Button
              type="button"
              variant="ghost"
              className="w-full justify-start"
              disabled={isDisabled?.(member) ?? false}
              onClick={() => onPick(member)}
            >
              <UserRound aria-hidden="true" />
              {member.username
                ? coupeMot(supRepLettre(member.username), 30)
                : t("publicProfile.anonymous")}
            </Button>
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <p className="text-center text-sm text-muted-foreground">
          {t("memberPicker.more", { count: hidden })}
        </p>
      )}
    </>
  );
}

interface MemberDirectoryPickerProps {
  readonly onPick: (member: CommunityMember) => void;
  // Un membre qu'on ne peut pas choisir reste listé, son bouton désactivé.
  readonly isDisabled?: (member: CommunityMember) => boolean;
  // Dans un formulaire : les membres n'apparaissent que pendant une recherche,
  // et un choix referme la liste. Sinon, ils sont listés d'emblée.
  readonly searchOnly?: boolean;
  // Le choix manque ou est refusé : la recherche se signale en erreur.
  readonly isInvalid?: boolean;
  // Le champ de recherche, pour qu'un formulaire y place le focus.
  readonly ref?: Ref<Pick<HTMLInputElement, "focus">>;
}

// Le choix d'un membre dans l'annuaire (`/community/members/others`), comme
// la liste déroulante d'en_develop : cherché par pseudo, trié par pseudo. Sert
// à ajouter un contact et à choisir les destinataires d'un message.
export default function MemberDirectoryPicker({
  onPick,
  isDisabled,
  searchOnly = false,
  isInvalid = false,
  ref,
}: MemberDirectoryPickerProps) {
  const { t } = useTranslation("user");
  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  useImperativeHandle(
    ref,
    () => ({
      focus: () => searchRef.current?.focus(),
    }),
    []
  );
  const showResults = !searchOnly || (search.trim() !== "" && q !== "");

  useEffect(() => {
    const timer = setTimeout(() => setQ(search.trim()), MEMBER_SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const handlePick = (member: CommunityMember) => {
    onPick(member);
    if (!searchOnly) return;
    setSearch("");
    setQ("");
    // Le bouton choisi disparaît avec la liste : le champ reprend le focus.
    searchRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor={searchId}>{t("memberPicker.search")}</Label>
        <Input
          ref={searchRef}
          id={searchId}
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          // Entrée cherche un membre, elle n'envoie pas le formulaire autour.
          onKeyDown={(event) => {
            if (event.key === "Enter") event.preventDefault();
          }}
          placeholder={t("memberPicker.placeholder")}
          autoComplete="off"
          aria-invalid={isInvalid}
        />
      </div>
      {showResults && (
        <MemberResults q={q} onPick={handlePick} isDisabled={isDisabled} />
      )}
    </div>
  );
}
