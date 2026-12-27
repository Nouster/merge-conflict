---
mot: "TOTAL"
titre: "Total de résultats"
niveau: 2
voir_aussi: [COUNT, SIZE]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - reponse: vrai
    affirmation: "Certaines API omettent ce champ pour éviter un calcul coûteux."
    explication: "Le total couvre toute la liste, toutes pages confondues."
    phrase: "Certaines API omettent ce champ pour éviter un calcul coûteux."
  - reponse: faux
    affirmation: "Le total renvoyé par une API ne compte que les éléments de la page courante."
    explication: "Le total vaut pour toute la liste, pas seulement pour la page courante."
    phrase: "Ne pas confondre total et nombre d'éléments de la page : le total vaut pour toute la liste."
---

## Définition

Le champ **total** d'une réponse paginée donne le nombre global d'éléments disponibles, pas seulement ceux de la page courante. Certaines API l'omettent, car le calculer sur une grande table peut coûter cher.

## Analogie

C'est l'affichage « 240 résultats » en haut d'une liste, qui vaut pour toutes les pages.

## En pratique

```json
{
  "data": [{ "id": 1 }, { "id": 2 }],
  "meta": { "totalCount": 240 }
}
```

## Pièges courants

- Ne pas confondre total et nombre d'éléments de la page : le total vaut pour toute la liste.
- Un total peut être inexact pendant des écritures concurrentes, car la liste évolue.

## À retenir

- Le total donne le nombre global d'éléments, toutes pages confondues.
- Certaines API omettent ce champ pour éviter un calcul coûteux.
