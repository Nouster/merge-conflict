---
mot: SCAN
titre: Parcours complet (scan)
niveau: 3
voir_aussi: [EXPLAIN, INDEX, SELECTIVITE]
docs:
  - titre: Documentation SQLite – EXPLAIN QUERY PLAN
    url: https://www.sqlite.org/eqp.html
defis:
  - affirmation: "Un parcours complet est toujours plus lent qu'un passage par un index."
    reponse: faux
    explication: "Sur une petite table, ou quand on garde presque tout, il est plus rapide."
    phrase: "Sur une petite table, un parcours complet peut être le plus rapide."
  - affirmation: "`SCAN` dans un plan SQLite veut dire que toute la table est lue."
    reponse: vrai
    explication: "`SEARCH` veut dire qu'un index est utilisé."
    phrase: "`SCAN` veut dire que toute la table est lue, `SEARCH` qu'un index sert."
---

## Définition

Un **parcours complet** (*scan*) lit **toutes les lignes** d'une table pour trouver celles qui conviennent. Dans un plan SQLite, il apparaît comme `SCAN table` ; une recherche par index apparaît comme `SEARCH`.

## Analogie

Chercher un nom dans un annuaire non trié : on lit toutes les pages.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, email TEXT);
EXPLAIN QUERY PLAN SELECT * FROM client WHERE email = 'ada@ex.fr';   -- SCAN client
CREATE INDEX idx_email ON client(email);
EXPLAIN QUERY PLAN SELECT * FROM client WHERE email = 'ada@ex.fr';   -- SEARCH ... USING INDEX
```

## Pièges courants

- Voir un `SCAN` sur une grosse table souvent interrogée sans réagir.
- Ajouter un index pour chaque `SCAN`, même sur une table de dix lignes.

## À retenir

- `SCAN` veut dire que toute la table est lue, `SEARCH` qu'un index sert.
- Sur une petite table, un parcours complet peut être le plus rapide.
