import { cn } from "@/lib/utils";

interface CountBadgeProps {
  readonly count: number;
  readonly className?: string;
}

// Pastille d'un nombre (panier, messages non lus, demandes de contact),
// absente à zéro. Masquée aux lecteurs d'écran : le lien ou le bouton qui la
// porte annonce le nombre.
export default function CountBadge({ count, className }: CountBadgeProps) {
  if (count <= 0) return null;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "min-w-5 rounded-full bg-primary px-1 text-center text-xs font-semibold leading-5 text-primary-foreground",
        className
      )}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
