---
mot: ASSOCIATE
titre: ASSOCIATE STATISTICS (Oracle)
niveau: 3
voir_aussi: [EXPLAIN, PROCEDURE]
docs:
  - titre: Oracle – SQL Language Reference
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/index.html
defis:
  - affirmation: "`ASSOCIATE STATISTICS` crée une table d'association entre deux tables."
    reponse: faux
    explication: "C'est une clause Oracle qui relie des statistiques à une fonction : la table d'association est un autre objet."
    phrase: "Croire que `ASSOCIATE STATISTICS` crée une table d'association : c'est une clause Oracle sur les fonctions."
  - affirmation: "Oracle utilise `ASSOCIATE STATISTICS` pour estimer le coût d'une fonction."
    reponse: vrai
    explication: "L'optimiseur s'appuie sur ces statistiques pour choisir son plan."
    phrase: "Donne à l'optimiseur le coût et la sélectivité d'une fonction."
---

## Définition

**`ASSOCIATE STATISTICS`** est une clause Oracle qui relie des statistiques (sélectivité, coût) à une fonction ou à un type utilisateur. L'optimiseur s'en sert pour estimer le coût d'un prédicat qui appelle cette fonction.

## Analogie

Un GPS qui connaît le temps moyen d'un tronçon avant de choisir l'itinéraire. Limite : le GPS estime la route, il ne la change pas.

## En pratique

```text
ASSOCIATE STATISTICS WITH FUNCTIONS ma_fonction
  DEFAULT SELECTIVITY 10
  DEFAULT COST (1000, 5, 0);
```

## Pièges courants

- Croire que `ASSOCIATE STATISTICS` crée une table d'association : c'est une clause Oracle sur les fonctions.
- Penser que sans statistiques l'optimiseur devine juste : il utilise alors des valeurs par défaut.
- Confondre avec `ANALYZE`, qui calcule les statistiques des tables et non celles des fonctions.

## À retenir

- `ASSOCIATE STATISTICS` : propre à Oracle.
- Donne à l'optimiseur le coût et la sélectivité d'une fonction.
- Ne pas confondre avec la table d'association (jointure N-N).
