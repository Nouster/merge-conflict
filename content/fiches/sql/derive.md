---
mot: DERIVE
titre: DERIVE
niveau: 3
voir_aussi: ["CTE", "ALIAS", "VIEW"]
docs:
  - titre: "Documentation PostgreSQL – Expressions de table"
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "Une table dérivée est stockée sur disque et reste disponible après la requête."
    reponse: faux
    explication: "Elle n'existe que le temps de la requête qui la définit."
    phrase: "Elle n'existe que le temps de la requête."
  - affirmation: "Une table dérivée est une sous-requête placée dans `FROM`, et elle a besoin d'un alias."
    reponse: vrai
    explication: "Le résultat de la sous-requête se lit comme une table nommée."
    phrase: "Elle se place dans `FROM` avec un alias."
---

## Définition

Une **table dérivée** est une **sous-requête placée dans `FROM`**, dont le résultat se lit comme une table. Elle reçoit un **alias** pour être référencée. Elle n'existe que le temps de la requête.

## Analogie

Un tableau recopié à la main pour un calcul ponctuel : on le jette une fois le calcul fini.

## En pratique

```sql
CREATE TABLE vente (vendeur TEXT, montant INTEGER);
INSERT INTO vente VALUES ('Ada', 10), ('Alan', 30), ('Ada', 20);

SELECT d.vendeur, d.total * 2 AS double_total
FROM (SELECT vendeur, SUM(montant) AS total FROM vente GROUP BY vendeur) AS d;
```

## Pièges courants

- Oublier l'alias : MySQL l'exige toujours pour une table dérivée.
- Croire que la table dérivée est stockée : elle est recalculée à chaque exécution de la requête.

## À retenir

- Elle se place dans `FROM` avec un alias.
- Sous-requête dans `FROM`, avec un alias.
- Elle n'existe que pendant la requête.
- Une CTE (`WITH`) fait le même travail, mais se nomme en tête de requête.
