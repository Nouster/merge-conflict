---
mot: ORDER
titre: "ORDER BY"
niveau: 3
voir_aussi: ["MATCH", "BULK"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Sans ORDER BY, la base ne garantit aucun ordre des lignes."
    reponse: vrai
    explication: "L'ordre n'est défini que par la clause."
    phrase: "Trie le résultat"
  - affirmation: "Sans ORDER BY, les lignes sont toujours triées par clé primaire."
    reponse: faux
    explication: "Aucun ordre n'est garanti."
    phrase: "Compter sur un ordre sans `ORDER BY` : la base n'en garantit aucun."
---

## Définition

Clause SQL qui **trie** les lignes renvoyées selon une ou plusieurs colonnes.

## Analogie

Comme ranger une liste de courses par rayon avant de partir au magasin.

## En pratique

```text
SELECT nom, date_inscription
FROM users
ORDER BY date_inscription DESC; -- plus récents d'abord
```

## Pièges courants

- Compter sur un ordre sans `ORDER BY` : la base n'en garantit aucun.
- Croire que les données changent : seul l'affichage du résultat est trié.

## À retenir

- Trie le résultat
- DESC inverse l'ordre
