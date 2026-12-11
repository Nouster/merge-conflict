---
mot: AGREGAT
titre: Fonction d'agrégat
niveau: 2
voir_aussi: [HAVING, "NULL", TRI]
docs:
  - titre: Documentation PostgreSQL – Aggregate Functions
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "`AVG` ignore les `NULL` au lieu de les compter comme des zéros."
    reponse: vrai
    explication: "Seul `COUNT(*)` compte toutes les lignes."
    phrase: "Croire que `AVG` compte les `NULL` comme des zéros."
  - affirmation: "On peut sélectionner une colonne ni groupée ni agrégée avec `GROUP BY`."
    reponse: faux
    explication: "C'est une erreur."
    phrase: "Sélectionner une colonne qui n'est ni groupée ni agrégée."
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
