import { Link } from "react-router";
import { Inbox, Send, UserCheck, UserPlus, UserX } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { useContactTab } from "@/features/Contact/hooks/useContacts";

interface ContactRequestLinkProps {
  readonly memberId: string;
}

// « Ajouter en contact », depuis le profil public d'un membre. Si une demande
// les lie déjà, un lien vers l'onglet où elle se trouve : une nouvelle serait
// refusée. Rien avant de savoir : le bouton changerait sous le clic.
export default function ContactRequestLink({
  memberId,
}: ContactRequestLinkProps) {
  const { t } = useTranslation("contact");
  const { tab, isPending } = useContactTab(memberId);

  if (isPending) return null;

  const link = {
    accepted: {
      to: "/user/contact",
      icon: UserCheck,
      label: t("nav.inContacts"),
    },
    received: {
      to: "/user/contact?tab=received",
      icon: Inbox,
      label: t("nav.answerRequest"),
    },
    sent: {
      to: "/user/contact?tab=sent",
      icon: Send,
      label: t("nav.sentRequest"),
    },
    ignored: {
      to: "/user/contact?tab=ignored",
      icon: UserX,
      label: t("nav.ignoredRequest"),
    },
    none: {
      to: `/user/contact/add?member=${encodeURIComponent(memberId)}`,
      icon: UserPlus,
      label: t("nav.addContact"),
    },
  }[tab ?? "none"];
  const Icon = link.icon;

  return (
    <Button asChild variant="outline" size="sm">
      <Link to={link.to}>
        <Icon aria-hidden="true" />
        {link.label}
      </Link>
    </Button>
  );
}
