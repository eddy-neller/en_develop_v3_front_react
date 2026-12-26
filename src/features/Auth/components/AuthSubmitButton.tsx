import type { ReactNode } from "react";
import LoadingButton from "@/components/LoadingButton";

interface AuthSubmitButtonProps {
  isBusy: boolean;
  label: string;
  busyLabel: string;
  // Icône lucide ; sa taille est fixée ici.
  icon: ReactNode;
}

// Bouton d'envoi commun aux formulaires d'authentification.
export default function AuthSubmitButton(props: AuthSubmitButtonProps) {
  return (
    <LoadingButton
      {...props}
      type="submit"
      size="lg"
      className="w-full bg-blue-600 font-medium text-white hover:bg-blue-700 [&_svg]:size-4"
    />
  );
}
