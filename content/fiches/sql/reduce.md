---
mot: REDUCE
titre: REDUCE
niveau: 3
voir_aussi: [MAPPER, AGGREGATE, GROUP]
docs:
  - titre: MongoDB – mapReduce
    url: https://www.mongodb.com/docs/manual/reference/command/mapReduce/
defis:
  - affirmation: "La phase reduce combine les valeurs d'une même clé en un résultat."
    reponse: vrai
    explication: "Map produit des paires, reduce les regroupe par clé et les réduit."
    phrase: "Le reduce arrive après le map, sur les valeurs regroupées par clé."
  - affirmation: "La phase reduce est exécutée avant la phase map."
    reponse: faux
    explication: "Reduce a besoin des paires produites par map : il vient après."
    phrase: "Le reduce arrive après le map, sur les valeurs regroupées par clé."
---

## Définition

**Reduce** est l'étape d'un traitement MapReduce qui combine toutes les valeurs produites pour une même clé par la phase map, en un seul résultat : une somme, un compte, une liste.

## Analogie

Le comptage des voix : chaque bureau fait ses bulletins (map), puis on additionne les totaux par candidat (reduce).

## En pratique

```text
// MongoDB : map émet (clé, valeur), reduce additionne
map:    emit(this.ville, this.montant)
reduce: (clé, valeurs) => Array.sum(valeurs)
```

## Pièges courants

- MongoDB a déprécié `mapReduce` au profit du pipeline d'agrégation : pour du code neuf, préférer `aggregate`.
- Une fonction reduce doit pouvoir être appliquée par morceaux : elle ne doit pas dépendre de l'ordre des valeurs.

## À retenir

- Map produit les paires, reduce les combine par clé.
- Le reduce arrive après le map.
- Le pipeline d'agrégation remplace aujourd'hui MapReduce chez MongoDB.
- Le reduce arrive après le map, sur les valeurs regroupées par clé.
