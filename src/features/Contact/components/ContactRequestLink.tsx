import { Link } from "react-router";
import { UserCheck, UserPlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { useIsContact } from "@/features/Contact/hooks/useContacts";

interface ContactRequestLinkProps {
  readonly memberId: string;
}

// « Ajouter en contact », depuis le profil public d'un membre ; déjà ajouté, un
// lien vers les contacts. Rien avant de savoir : le bouton changerait sous le
// clic.
export default function ContactRequestLink({
  memberId,
}: ContactRequestLinkProps) {
  const { t } = useTranslation("contact");
  const { data: isContact, isPending } = useIsContact(memberId);

  if (isPending) return null;

  if (isContact) {
    return (
      <Button asChild variant="outline" size="sm">
        <Link to="/user/contact">
          <UserCheck aria-hidden="true" />
          {t("nav.inContacts")}
        </Link>
      </Button>
    );
  }

  return (
    <Button asChild variant="outline" size="sm">
      <Link to={`/user/contact/add?member=${encodeURIComponent(memberId)}`}>
        <UserPlus aria-hidden="true" />
        {t("nav.addContact")}
      </Link>
    </Button>
  );
}
