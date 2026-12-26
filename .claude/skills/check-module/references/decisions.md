# Déjà tranché — ne pas reproposer

Différences avec la v2 et idées que l'utilisateur a écartées ou reportées. Ce qui est reporté avec un
plan est dans `docs/plus-tard.md` ; les écarts du portage, dans `docs/migration-community.md`.

| Module      | Décision                                                                                                                               |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| accueil     | Abandonnés : la partie Forum avec son carrousel, les cartes de modules.                                                                |
| portfolio   | La capture n'est pas cliquable, l'adresse n'est pas affichée.                                                                          |
| partner     | L'adresse du site n'est pas affichée. Écartés : liste « mes propositions », changer l'image après l'envoi, image ou adresse cliquable. |
| survey      | Sur mobile, le sondage choisi s'ouvre sous le menu, comme dans la v2.                                                                  |
| gallery     | La visionneuse d'images viendra plus tard, faite maison, sans dépendance, sur sa propre branche. La licence de lightGallery l'exclut.  |
| jukebox     | Reporté : garder lecture aléatoire et répétition d'une visite à l'autre.                                                               |
| forum, news | Reporté : avatar et rôle de l'auteur d'un message, que `service_community` ne connaît pas.                                             |
| forum       | Seuls les modérateurs suppriment une réponse, même si l'API le permet à son auteur.                                                    |
| auth        | Reporté (`docs/plus-tard.md`) : boutons Google, Facebook et Apple sans effet, affirmations SOC2 et disponibilité.                      |
| tous        | Site de formation : ni pages légales, ni préparatifs de mise en ligne.                                                                 |

## Connu, encore ouvert

À rappeler en une ligne si le module est contrôlé, pas à présenter comme une découverte :

- **contactform** : la page confirme l'envoi, mais le back n'enregistre ni n'envoie le message.
- **contact** : une demande ignorée est une impasse, ni visible ni renouvelable (409).
- **contact** : la recherche de membres porte aussi sur la ville.
