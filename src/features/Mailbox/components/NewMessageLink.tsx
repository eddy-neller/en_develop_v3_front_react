import { Link } from "react-router";
import { SquarePlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

// « Nouveau message », en haut de la boîte et de chaque message lu.
export default function NewMessageLink() {
  const { t } = useTranslation("mailbox");

  return (
    <div className="mb-6 text-center">
      <Button asChild>
        <Link to="/user/mailbox/add">
          <SquarePlus aria-hidden="true" />
          {t("nav.newMessage")}
        </Link>
      </Button>
    </div>
  );
}
