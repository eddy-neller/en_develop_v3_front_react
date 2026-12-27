import { useEffect, useEffectEvent, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useBlocker, useNavigate, type To } from "react-router";
import { useConfirm } from "@/contexts/ConfirmContext";

/**
 * Demande confirmation avant de quitter un formulaire commencé : par un lien
 * ou le retour du navigateur (boîte du site), en rechargeant ou en fermant
 * l'onglet (message du navigateur, seul permis dans ce cas).
 *
 * Rend le `navigate` à appeler une fois la saisie enregistrée : lui seul passe
 * sans question, le formulaire étant encore « modifié » à ce moment-là.
 */
export const useUnsavedChanges = (isDirty: boolean) => {
  const { t } = useTranslation("common");
  const confirm = useConfirm();
  const navigate = useNavigate();
  const isSavedRef = useRef(false);

  const blocker = useBlocker(
    ({ currentLocation, nextLocation, historyAction }) =>
      isDirty &&
      !isSavedRef.current &&
      // Un remplacement est une redirection du site (session finie), jamais un
      // choix du visiteur : rien ne le ferait revenir en arrière.
      historyAction !== "REPLACE" &&
      // Une ancre laisse le formulaire en place ; un paramètre peut le fermer
      // (`?edit` du profil).
      currentLocation.pathname + currentLocation.search !==
        nextLocation.pathname + nextLocation.search
  );

  const askToLeave = useEffectEvent(() =>
    confirm({
      title: t("unsavedChanges.title"),
      description: t("unsavedChanges.description"),
      confirmLabel: t("unsavedChanges.leave"),
      destructive: true,
    })
  );

  useEffect(() => {
    if (blocker.state !== "blocked") return undefined;
    // Un second départ pendant la question en pose une autre : la réponse à
    // la première ne compte plus.
    let isCurrent = true;
    void askToLeave().then((leaves) => {
      if (!isCurrent) return;
      if (leaves) blocker.proceed();
      else blocker.reset();
    });
    return () => {
      isCurrent = false;
    };
  }, [blocker]);

  useEffect(() => {
    if (!isDirty) return undefined;
    const holdUnload = (event: BeforeUnloadEvent) => {
      if (!isSavedRef.current) event.preventDefault();
    };
    window.addEventListener("beforeunload", holdUnload);
    return () => window.removeEventListener("beforeunload", holdUnload);
  }, [isDirty]);

  return (to: To) => {
    isSavedRef.current = true;
    void navigate(to);
  };
};
