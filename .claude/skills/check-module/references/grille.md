# Grille de contrôle

Chaque ligne vient d'un défaut réellement trouvé sur ce site, après des tests verts. La visite
automatique couvre déjà : débordement, `h1`, titre d'onglet, fil d'Ariane, clés de traduction brutes,
contraste et règles d'axe, formulaire vide, erreurs de console et d'API, menus au clavier.

## À l'œil (captures)

- **Le texte est vrai** : il décrit ce que la page fait. Pas de promesse que le site ne tient pas,
  pas de fonctionnalité annoncée absente, ni de fonctionnalité présente jamais annoncée.
- **Le texte est dans la bonne langue**, dates et messages d'erreur du back compris.
- **Rien n'est dit deux fois** : titre de la page repris dans la carte, libellé et placeholder.
- **Nombres** : séparateur de milliers, singulier et pluriel, pourcentages.
- **Alignements** : cartes d'une même liste de même hauteur, images au même format, actions au même
  endroit d'une page à l'autre, espace avant le pied de page.
- **Image absente** : le cadre de remplacement n'est pas plus voyant que le contenu.
- **Textes longs** : pseudo, titre ou adresse sans espace ; coupés proprement ou repliés.
- **Mobile** : l'action principale se voit sans défiler, onglets et boutons ne sont pas à l'étroit.
- **Ce qui se clique se voit** : un titre qui est un lien ressemble à un lien, une case à cocher se
  distingue du fond.

## Les états

- Liste vide, une seule page, dernière page, page au-delà de la dernière (`?page=999`).
- Catégorie ou filtre choisi, sous-catégorie, retour à « Toutes ».
- Donnée absente : id inconnu, élément supprimé, membre sans avatar ni texte.
- Chargement : spinner, puis contenu, sans saut de mise en page.
- Refus du back (403, 409, 422, 429) et panne (500, réseau coupé) : un message qui dit quoi faire,
  et une liste relue après le refus.
- Visiteur, membre, auteur du contenu, modérateur : chacun voit ses actions, et elles seules.

## Les gestes

- **Après une action**, l'écran suit : liste, compteurs de l'en-tête et du menu, page courante
  gardée, position ramenée sur l'élément ajouté ou modifié.
- **Changer de page ou de catégorie** ramène au début de la liste, pas au milieu ni sous l'écran.
- **Supprimer** demande confirmation avec le dialogue du site.
- **Pendant l'envoi**, le bouton est occupé et ne part pas deux fois.
- **Lien vers une page protégée** : après la connexion, retour à la page demandée.
- **Changer de langue ou de thème** sur la page : tout suit, sans recharger.
- **Page laissée ouverte** : « il y a 2 minutes » avance ; un autre onglet se met à jour.
- **Toute la zone attendue est cliquable** (la ligne d'un message, pas seulement son titre), et un
  clic à côté d'une case n'ouvre rien.

## Face au back

- Longueurs, champs obligatoires et formats : mêmes règles des deux côtés. Plus sévère dans le front,
  une saisie valable est refusée ; plus souple, l'erreur n'arrive qu'à l'envoi.
- Droits : aucun bouton pour une action que le back refuse, aucune action permise sans bouton.
- Un champ renvoyé et jamais montré, ou montré et jamais renvoyé.
- Une confirmation (« message envoyé ») correspond à ce que le back fait vraiment.
- Une limite de l'API (100 éléments par page, états filtrés) n'ampute pas l'écran sans le dire.
- Aucune impasse : chaque état d'une donnée laisse une suite possible.

## Face à la v2

- Pages, liens d'entrée et de retour, position des actions, tri par défaut.
- Aperçu avant envoi, valeurs préremplies, messages de confirmation.
- Animation qui semble absente : `prefers-reduced-motion` est peut-être actif sur la machine de
  l'utilisateur (Windows : « Effets d'animation »), ce n'est pas un défaut.
