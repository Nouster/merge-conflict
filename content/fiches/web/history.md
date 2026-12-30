---
mot: HISTORY
titre: HISTORY
niveau: 1
voir_aussi: [REDIRECT, SEARCH]
docs:
  - titre: MDN – History API
    url: https://developer.mozilla.org/en-US/docs/Web/API/History_API
defis:
  - affirmation: "pushState ajoute une entrée sans rechargement."
    reponse: vrai
    explication: "Il change l'URL et l'historique, sans nouvelle requête de page."
    phrase: "pushState ajoute une entrée sans rechargement."
  - affirmation: "pushState recharge la page comme un lien classique."
    reponse: faux
    explication: "pushState n'envoie pas de requête : la page reste en place."
    phrase: "Croire que pushState recharge la page : il change seulement l'URL et l'état affiché."
---

## Définition

L'**historique** (history) du navigateur est une pile d'entrées. `history.pushState` ajoute une URL sans recharger la page, et le bouton retour revient à l'entrée précédente.

## Analogie

Des cartes postales empilées : on revient à la précédente sans refaire le trajet.

## En pratique

```javascript
history.pushState({ page: 2 }, "", "/produits/2");
history.back(); // revient à l'URL précédente
```

## Pièges courants

- Croire que pushState recharge la page : il change seulement l'URL et l'état affiché.
- Oublier de gérer popstate : le bouton retour change l'URL sans que l'application le sache.

## À retenir

- pushState ajoute une entrée sans rechargement.
- Le bouton retour déclenche l'événement popstate.
