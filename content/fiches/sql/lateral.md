---
mot: LATERAL
titre: LATERAL (sous-requête latérale)
niveau: 3
voir_aussi: [CORRELATED, SELECT, CROSS]
docs:
  - titre: Documentation PostgreSQL – Expressions de table
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "LATERAL rend une sous-requête indépendante des tables qui la précèdent."
    reponse: faux
    explication: "C'est l'inverse : LATERAL autorise la sous-requête à voir ces tables."
    phrase: "Sans `LATERAL`, la sous-requête ne peut pas référencer `c.id` : PostgreSQL refuse la requête."
  - affirmation: "Une sous-requête LATERAL est exécutée pour chaque ligne."
    reponse: vrai
    explication: "Elle fonctionne comme une boucle sur les lignes précédentes."
    phrase: "Chaque ligne déclenche une exécution de la sous-requête : sans index sur la liaison, c'est lent."
---

## Définition

**`LATERAL`** permet à une sous-requête de la clause `FROM` de référencer les colonnes des tables qui la précèdent. Elle est alors évaluée pour chaque ligne, comme une boucle.

## Analogie

Pour chaque client, aller chercher ses trois dernières commandes : la recherche dépend du client en cours.

## En pratique

```text
-- PostgreSQL : les 3 dernières commandes de chaque client
SELECT c.nom, t.montant
FROM client c,
     LATERAL (SELECT montant FROM commande
              WHERE client_id = c.id
              ORDER BY date_commande DESC
              LIMIT 3) t;
```

## Pièges courants

- Sans `LATERAL`, la sous-requête ne peut pas référencer `c.id` : PostgreSQL refuse la requête.
- Chaque ligne déclenche une exécution de la sous-requête : sans index sur la liaison, c'est lent.

## À retenir

- `LATERAL` : une sous-requête qui voit la ligne courante.
- Idéal pour « les N derniers par groupe ».
- Sans index sur la colonne de liaison, c'est une boucle coûteuse.
