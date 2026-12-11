---
mot: SQL
titre: SQL
niveau: 1
voir_aussi: [REQUETE, SGBD, RELATIONNEL]
docs:
  - titre: Documentation SQLite – Le langage SQL compris par SQLite
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "SQL est un langage où l'on décrit pas à pas comment chercher les lignes."
    reponse: faux
    explication: "Il est déclaratif : on dit ce qu'on veut, la base choisit comment."
    phrase: "SQL est déclaratif : on dit ce qu'on veut, la base choisit comment."
  - affirmation: "Les mots-clés SQL peuvent s'écrire en minuscules."
    reponse: vrai
    explication: "`select` et `SELECT` sont identiques ; la majuscule aide à lire."
    phrase: "Les mots-clés SQL peuvent s'écrire en minuscules."
---

## Définition

**SQL** (*Structured Query Language*) est le langage normalisé des bases relationnelles. Il est **déclaratif** : on décrit le résultat voulu, le SGBD trouve comment l'obtenir.

## Analogie

Commander au restaurant : on dit quel plat on veut, pas comment le cuisiner.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
select nom from client where ville = 'Lyon';   -- même chose en minuscules
```

## Pièges courants

- Croire que chaque base parle exactement le même SQL : chacune a ses ajouts.
- Penser qu'un ordre précis des lignes est garanti sans `ORDER BY`.

## À retenir

- SQL est déclaratif : on dit ce qu'on veut, la base choisit comment.
- Les mots-clés SQL peuvent s'écrire en minuscules.
