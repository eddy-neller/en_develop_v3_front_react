import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCart } from "@/features/Shop/hooks/useCart";
import CountBadge from "@/components/layout/CountBadge";
import { NAV_ITEM_CLASS } from "@/components/layout/navItems";
import { cn } from "@/lib/utils";

const CartBadge = () => {
  const { data: cart } = useCart();
  const { t } = useTranslation("cart");

  const itemCount = cart?.totalQuantity ?? 0;

  return (
    <Link
      to="/cart"
      className={cn(NAV_ITEM_CLASS, "relative w-11 px-0")}
      aria-label={t("badge", { count: itemCount })}
    >
      <ShoppingCart className="h-5 w-5" />
      <CountBadge count={itemCount} className="absolute -right-1 -top-1" />
    </Link>
  );
};

export default CartBadge;
