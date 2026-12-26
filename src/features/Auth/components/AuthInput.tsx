import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Champ des formulaires d'authentification : en thème clair, son fond gris le
// détache de la carte blanche. Le thème sombre garde le fond du champ shadcn.
export default function AuthInput({
  className,
  ...props
}: ComponentProps<typeof Input>) {
  return (
    <Input className={cn("bg-muted dark:bg-input/30", className)} {...props} />
  );
}
