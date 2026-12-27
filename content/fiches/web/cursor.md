---
mot: CURSOR
titre: "Curseur de pagination"
niveau: 2
voir_aussi: [PAGEABLE]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Un curseur désigne un emplacement dans l'ordre de tri, pas un numéro de page."
    reponse: vrai
    explication: "Le curseur reprend la lecture après un élément précis, quel que soit le numéro."
    phrase: "Croire qu'un curseur donne un numéro de page : il désigne un emplacement dans l'ordre de tri."
  - affirmation: "Le client doit décoder le curseur pour retrouver l'emplacement suivant."
    reponse: faux
    explication: "Le curseur est opaque : le client le renvoie tel quel."
    phrase: "Décoder le curseur côté client : il doit rester opaque, sinon le format ne peut plus évoluer."
---

## Définition

Un **curseur** est un jeton opaque qui marque l'emplacement de la page suivante, sans numéro de page. Le client le renvoie tel quel pour obtenir la suite, ce qui reste stable même si des lignes sont ajoutées.

## Analogie

Le marque-page d'un livre : on reprend à l'endroit marqué, même si des pages ont été insérées avant.

## En pratique

```json
{
  "items": [{"id": 41}, {"id": 42}],
  "next_cursor": "eyJpZCI6NDJ9"
}
```

## Pièges courants

- Décoder le curseur côté client : il doit rester opaque, sinon le format ne peut plus évoluer.
- Croire qu'un curseur donne un numéro de page : il désigne un emplacement dans l'ordre de tri.

## À retenir

- Le curseur est opaque : on le renvoie sans le lire.
- Il est plus stable qu'un décalage numérique.
