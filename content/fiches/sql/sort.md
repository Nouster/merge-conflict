---
mot: SORT
titre: SORT
niveau: 1
voir_aussi: [ORDER, TRI, LIMIT]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Avec la collation par défaut de SQLite, `Zoé` vient avant `adam` dans un tri croissant."
    reponse: vrai
    explication: "La comparaison est binaire : les majuscules et les lettres accentuées ont leur propre place."
    phrase: "Attendre un ordre « naturel » pour les textes : avec la collation binaire de SQLite, `Z` précède `a`."
  - affirmation: "Trier une très grande table sans `LIMIT` ne coûte rien de plus qu'un tri ordinaire."
    reponse: faux
    explication: "Le tri de toutes les lignes coûte du temps et de la mémoire ; limiter le résultat aide."
    phrase: "Trier une grande table sans `LIMIT` : tout est trié avant d'être affiché."
---

## Définition

**Sort** (trier) désigne le fait de ranger les résultats selon un critère. En SQL, on le fait avec `ORDER BY`.

## Analogie

Ranger une bibliothèque par auteur : c'est plus long avec 100 000 livres, et on ne sort parfois que les dix premiers.

## En pratique

```sql
CREATE TABLE score (joueur TEXT, points INTEGER);
INSERT INTO score VALUES ('Ada', 120), ('Alan', 300), ('Grace', 210);

-- les deux meilleurs scores
SELECT joueur, points FROM score ORDER BY points DESC LIMIT 2;
```

## Pièges courants

- Trier une grande table sans `LIMIT` : tout est trié avant d'être affiché.
- Attendre un ordre « naturel » pour les textes : avec la collation binaire de SQLite, `Z` précède `a`.

## À retenir

- Trier avec `ORDER BY`.
- Limiter le nombre de lignes quand c'est possible.
- Vérifier la collation pour les textes.
