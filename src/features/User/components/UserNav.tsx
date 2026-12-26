import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuthUser } from "@/features/Auth/hooks/useAuthSession";
import {
  User,
  CreditCard,
  Key,
  UserCircle,
  LogOut,
  ChevronDown,
  MapPin,
  Signature,
  Users,
  MessageSquare,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { useLogout } from "@/features/Auth/hooks/useLogout";
import { useReceivedContactCount } from "@/features/Contact/hooks/useContacts";
import { useUnreadMessageCount } from "@/features/Mailbox/hooks/useMailbox";
import CountBadge from "@/components/layout/CountBadge";
import { NAV_ITEM_CLASS } from "@/components/layout/navItems";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const UserNav = () => {
  const location = useLocation();
  const authUser = useAuthUser();
  const { logout } = useLogout();
  const { t } = useTranslation("user");
  const [open, setOpen] = useState(false);
  const { data: unreadMessages = 0 } = useUnreadMessageCount();
  const { data: receivedContacts = 0 } = useReceivedContactCount();
  const pending = unreadMessages + receivedContacts;

  if (!authUser) return null;

  const USER_PATHS = [
    "/user",
    "/user/profile",
    "/user/avatar",
    "/user/userbar",
    "/user/password",
    "/user/addresses",
    "/user/contact",
    "/user/mailbox",
  ];
  const isAuthActive = USER_PATHS.some((p) => location.pathname.startsWith(p));

  return (
    <div className="relative">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(NAV_ITEM_CLASS, "relative")}
            data-active={isAuthActive}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={
              pending > 0
                ? t("userNav.menuPending", { count: pending })
                : t("userNav.menu")
            }
          >
            <User className="h-5 w-5" />
            <ChevronDown className="h-4 w-4 hidden md:inline" />
            {/* Sur mobile, les liens de la barre vers la messagerie et les
                contacts sont masqués : le menu prend leurs compteurs. */}
            <CountBadge
              count={pending}
              className="absolute -right-1 -top-1 sm:hidden"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="w-56 p-0"
          align="end"
          sideOffset={8}
          role="menu"
          aria-label={t("userNav.menu")}
          // Radix donne le focus au premier bouton, sans compter les liens :
          // ce serait « Déconnexion », qu'un second Entrée validerait.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            if (event.currentTarget instanceof HTMLElement) {
              event.currentTarget.querySelector("a")?.focus();
            }
          }}
        >
          <div className="p-1">
            <Link
              to="/user"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <User className="h-4 w-4" />
              {t("userNav.dashboard")}
            </Link>
            <Separator className="my-1" />
            <Link
              to="/user/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <CreditCard className="h-4 w-4" />
              {t("userNav.profile")}
            </Link>
            <Link
              to="/user/avatar"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <UserCircle className="h-4 w-4" />
              {t("userNav.avatar")}
            </Link>
            <Link
              to="/user/userbar"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <Signature className="h-4 w-4" />
              {t("userNav.userbar")}
            </Link>
            <Link
              to="/user/password"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <Key className="h-4 w-4" />
              {t("userNav.password")}
            </Link>
            <Separator className="my-1" />
            <Link
              to="/user/addresses"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <MapPin className="h-4 w-4" />
              {t("userNav.addresses")}
            </Link>
            <Separator className="my-1" />
            <Link
              to="/user/mailbox"
              onClick={() => setOpen(false)}
              aria-label={
                unreadMessages > 0
                  ? t("userNav.mailboxPending", { count: unreadMessages })
                  : undefined
              }
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              {t("userNav.mailbox")}
              <CountBadge count={unreadMessages} className="ml-auto" />
            </Link>
            <Link
              to={
                receivedContacts > 0
                  ? "/user/contact?tab=received"
                  : "/user/contact"
              }
              onClick={() => setOpen(false)}
              aria-label={
                receivedContacts > 0
                  ? t("userNav.contactsPending", { count: receivedContacts })
                  : undefined
              }
              className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors"
            >
              <Users className="h-4 w-4" />
              {t("userNav.contacts")}
              <CountBadge count={receivedContacts} className="ml-auto" />
            </Link>
            <Separator className="my-1" />
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent transition-colors text-red-600 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" />
              {t("userNav.logout")}
            </button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default UserNav;
