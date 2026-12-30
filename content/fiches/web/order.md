---
mot: ORDER
titre: Ordre de tri
niveau: 2
voir_aussi: [BULK, SUMMARY]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Array
defis:
  - reponse: vrai
    affirmation: "Sans paramètre d'ordre, une API ne garantit aucun tri."
    explication: "Le client doit demander explicitement le sens voulu."
    phrase: "Sans paramètre d'ordre, une API ne garantit aucun tri."
  - reponse: faux
    affirmation: "Une liste renvoyée par l'API est toujours triée par date."
    explication: "Sans ordre explicite, une liste paginée peut changer d'ordre entre deux pages."
    phrase: "Sans ordre explicite, une liste paginée peut changer d'ordre entre deux pages."
---

## Définition

L'**ordre** est le sens de tri des résultats renvoyés par une liste, généralement croissant ou décroissant. Il doit être précisé par un paramètre, car sans lui l'API ne garantit aucun ordre.

## Analogie

C'est le sens de lecture d'un annuaire : de A à Z, ou de Z à A.

## En pratique

```text
GET /produits?tri=prix&ordre=desc
# résultats du plus cher au moins cher
```

## Pièges courants

- Sans ordre explicite, une liste paginée peut changer d'ordre entre deux pages.
- Trier sur un champ non indexé peut coûter cher côté serveur.

## À retenir

- Sans paramètre d'ordre, une API ne garantit aucun tri.
- Le tri se combine souvent avec la pagination.
