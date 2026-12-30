---
mot: KEYWORD
titre: KEYWORD
niveau: 1
voir_aussi: ["SQL", "SELECT", "ALIAS"]
docs:
  - titre: "Documentation PostgreSQL – Mots-clés SQL"
    url: https://www.postgresql.org/docs/current/sql-keywords-appendix.html
defis:
  - affirmation: "Un mot-clé est réservé et ne peut pas servir de nom simple de colonne."
    reponse: vrai
    explication: "Il faut alors l’entourer de guillemets."
    phrase: "Un mot-clé est réservé."
  - affirmation: "Les mots-clés SQL font la différence entre majuscules et minuscules."
    reponse: faux
    explication: "`SELECT` et `select` sont identiques ; ce sont les noms entre guillemets qui sont sensibles."
    phrase: "Nommer une colonne `order` ou `group` sans guillemets : la requête échoue."
---

## Définition

Un **mot-clé** est un mot réservé par SQL, comme `SELECT`, `ORDER` ou `GROUP`. On ne peut pas le prendre comme nom de colonne sans l’entourer de guillemets doubles.

## Analogie

Un nom réservé dans un immeuble : on peut s’appeler « Accueil », mais le guichet ne vous laisse pas l’utiliser comme nom d’étage.

## En pratique

```sql
CREATE TABLE commande (id INTEGER PRIMARY KEY, "order" TEXT);
INSERT INTO commande ("order") VALUES ('C-42');
SELECT "order" FROM commande;
```

## Pièges courants

- Nommer une colonne `order` ou `group` sans guillemets : la requête échoue.
- Croire que le guillemet change le sens du mot : il marque seulement un nom.

## À retenir

- Un mot-clé est réservé.
- Entourer le nom de guillemets doubles pour le garder.
- Préférer des noms qui ne sont pas réservés.
