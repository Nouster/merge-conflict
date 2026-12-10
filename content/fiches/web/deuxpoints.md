---
mot: DEUXPOINTS
titre: Deux-points en JSON
niveau: 1
voir_aussi: [JSON, VIRGULE, GUILLEMETS]
docs:
  - titre: MDN – Travailler avec JSON
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON
defis:
  - affirmation: "En JSON, on peut remplacer `:` par `=`."
    reponse: faux
    explication: "Seul le deux-points est accepté."
    phrase: "Seul le deux-points sépare une clé de sa valeur."
  - affirmation: "Dans un tableau JSON, il n'y a pas de deux-points."
    reponse: vrai
    explication: "Seulement des valeurs séparées par des virgules."
    phrase: "Un tableau n'a que des valeurs, sans deux-points."
---

## Définition

Dans un objet JSON, le **deux-points** `:` sépare une **clé** de sa **valeur** : `"titre": "Dune"`. Aucun autre signe n'est accepté. Un tableau, lui, n'a que des valeurs, donc pas de deux-points.

## Analogie

Une fiche d'identité : « Nom : Dupont ».

## En pratique

```json
{ "titre": "Dune", "notes": [4, 5, 3] }
```

## Pièges courants

- Écrire `"titre" = "Dune"` comme dans un fichier de configuration.
- Mettre des paires clé: valeur dans un tableau au lieu d'un objet.

## À retenir

- Seul le deux-points sépare une clé de sa valeur.
- Un tableau n'a que des valeurs, sans deux-points.
