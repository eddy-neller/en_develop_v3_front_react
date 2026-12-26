import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AuthFormCardProps {
  // À omettre quand le titre de la page nomme déjà le formulaire.
  title?: string;
  children: ReactNode;
}

// Cadre qui détache les champs d'un formulaire du dégradé de l'AuthCard.
export default function AuthFormCard({ title, children }: AuthFormCardProps) {
  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      {title && (
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            {title}
          </CardTitle>
        </CardHeader>
      )}
      <CardContent>{children}</CardContent>
    </Card>
  );
}
