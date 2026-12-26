import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { useBreadcrumb } from "@/contexts/BreadcrumbContext";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import MessageList from "@/features/Mailbox/components/MessageList";
import NewMessageLink from "@/features/Mailbox/components/NewMessageLink";

export default function InboxPage() {
  const { t } = useTranslation("mailbox");
  const { setBreadcrumbItems } = useBreadcrumb();

  useEffect(() => {
    setBreadcrumbItems([
      {
        key: "user",
        title: t("breadcrumb.dashboard"),
        linkProps: { to: "/user" },
      },
      { key: "user-mailbox", title: t("breadcrumb.inbox"), active: true },
    ]);
  }, [setBreadcrumbItems, t]);

  return (
    <>
      <Helmet>
        <title>{t("helmet.inbox.title")}</title>
        <meta name="description" content={t("helmet.inbox.description")} />
      </Helmet>

      <PageShell>
        <PageHeader title={t("title")}>{t("inbox.tagline")}</PageHeader>
        <NewMessageLink />
        <MessageList />
      </PageShell>
    </>
  );
}
