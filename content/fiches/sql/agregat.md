---
mot: AGREGAT
titre: Fonction d'agrégat
niveau: 2
voir_aussi: [HAVING, "NULL", TRI]
docs:
  - titre: Documentation PostgreSQL – Aggregate Functions
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
---

## Définition

Une **fonction d'agrégat** résume plusieurs lignes en une valeur : **`COUNT`**, **`SUM`**, **`AVG`**, **`MIN`**, **`MAX`**. Avec `GROUP BY`, on obtient un résultat par groupe (un total par client, une moyenne par mois). Les agrégats ignorent les `NULL`, sauf `COUNT(*)`.

## Analogie

Le ticket de caisse : des dizaines d'articles, résumés en une ligne « total », et éventuellement un sous-total par rayon.

## En pratique

```sql
CREATE TABLE note (eleve TEXT, matiere TEXT, valeur REAL);
INSERT INTO note VALUES ('Ada', 'maths', 18), ('Ada', 'java', 19), ('Alan', 'maths', 14), ('Alan', 'java', NULL);
SELECT eleve, count(*) AS notes, count(valeur) AS notees, avg(valeur) AS moyenne, max(valeur) AS meilleure
FROM note
GROUP BY eleve;
```

## Pièges courants

- Sélectionner une colonne qui n'est ni groupée ni agrégée.
- Croire que `AVG` compte les `NULL` comme des zéros.
- Faire la somme en Java après avoir chargé toutes les lignes.

## À retenir

- `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.
- Avec `GROUP BY` : un résultat par groupe.
- Les `NULL` sont ignorés (sauf `COUNT(*)`).
