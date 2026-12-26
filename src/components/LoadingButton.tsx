import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

// Les props du Button de shadcn, ref comprise : React 19 la passe en prop.
type ButtonProps = ComponentProps<typeof Button>;

interface LoadingButtonProps extends ButtonProps {
  isBusy?: boolean;
  label: ReactNode;
  busyLabel?: ReactNode;
  icon?: ReactNode;
}

// Le bouton d'envoi des formulaires : sa couleur, noire en thème clair et blanche
// en thème sombre, est fixée ici pour tout le site.
const LoadingButton = ({
  isBusy = false,
  label,
  busyLabel,
  icon,
  disabled,
  className,
  children,
  ...rest
}: LoadingButtonProps) => {
  return (
    <Button
      {...rest}
      disabled={disabled || isBusy}
      aria-busy={isBusy || undefined}
      className={cn(
        "bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-100",
        className
      )}
    >
      {isBusy ? (
        <>
          {/* Décoratif : `aria-busy` et le libellé disent déjà l'attente. */}
          <Spinner role="presentation" aria-hidden="true" className="mr-2" />
          {busyLabel ?? label}
        </>
      ) : (
        <>
          {icon ? (
            <span className="mr-2 inline-flex items-center">{icon}</span>
          ) : null}
          {label}
        </>
      )}
      {children}
    </Button>
  );
};

export default LoadingButton;
