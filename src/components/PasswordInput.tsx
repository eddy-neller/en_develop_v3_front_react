import { useState, type ComponentProps } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface PasswordInputProps extends Omit<
  ComponentProps<typeof Input>,
  "type" | "autoComplete"
> {
  // Noms du bouton : ils désignent le champ quand la page en a plusieurs.
  showLabel: string;
  hideLabel: string;
  // Dit au gestionnaire de mots de passe s'il remplit le champ ou en propose un.
  autoComplete: "current-password" | "new-password";
}

// Champ mot de passe avec son bouton « afficher ». Une erreur se signale par
// `aria-invalid`, qui colore aussi la bordure (voir Input).
export default function PasswordInput({
  showLabel,
  hideLabel,
  className,
  ...props
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <div className="relative">
      <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        {...props}
        type={isVisible ? "text" : "password"}
        className={cn("px-10", className)}
      />
      <button
        type="button"
        onClick={() => setIsVisible((prev) => !prev)}
        className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md p-2 text-muted-foreground hover:text-foreground"
        aria-label={isVisible ? hideLabel : showLabel}
      >
        <Icon className="h-5 w-5" />
      </button>
    </div>
  );
}
