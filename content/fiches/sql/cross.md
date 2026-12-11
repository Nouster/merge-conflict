---
mot: CROSS
titre: CROSS JOIN
niveau: 2
voir_aussi: [PRODUIT, JOINTURE]
docs:
  - titre: Documentation SQLite – SELECT (jointures)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`CROSS JOIN` a besoin d'une condition `ON`."
    reponse: faux
    explication: "Il n'en a pas : il associe chaque ligne à chaque ligne."
    phrase: "`CROSS JOIN` n'a pas de condition."
  - affirmation: "3 tailles et 4 couleurs donnent 12 lignes avec `CROSS JOIN`."
    reponse: vrai
    explication: "3 × 4 combinaisons."
    phrase: "Le nombre de lignes est le produit des deux tailles."
---

## Définition

**`CROSS JOIN`** associe **chaque ligne** de la première table à **chaque ligne** de la seconde, sans condition. C'est le produit cartésien, écrit exprès.

## Analogie

Toutes les tenues possibles avec 3 pantalons et 4 chemises : 12 combinaisons.

## En pratique

```sql
CREATE TABLE taille (t TEXT);
CREATE TABLE couleur (c TEXT);
INSERT INTO taille VALUES ('S'), ('M'), ('L');
INSERT INTO couleur VALUES ('rouge'), ('bleu'), ('noir'), ('blanc');
SELECT count(*) FROM taille CROSS JOIN couleur;   -- 12
```

## Pièges courants

- L'utiliser sur deux grosses tables : un million × un million de lignes.
- Le fabriquer par accident en oubliant le `ON` d'une jointure.

## À retenir

- `CROSS JOIN` n'a pas de condition.
- Le nombre de lignes est le produit des deux tailles.
