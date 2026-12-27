---
mot: SCALE
titre: SCALE
niveau: 2
voir_aussi: [DECIMAL, FLOAT, CAST]
docs:
  - titre: Documentation PostgreSQL – Types numériques
    url: https://www.postgresql.org/docs/current/datatype-numeric.html
defis:
  - affirmation: "Dans `NUMERIC(10,2)`, le 2 est le nombre total de chiffres."
    reponse: faux
    explication: "Le 10 est le total ; le 2 est le nombre de chiffres après la virgule."
    phrase: "Dans NUMERIC(10,2), le 2 est le nombre de chiffres après la virgule."
  - affirmation: "Pour de l'argent, `FLOAT` est déconseillé au profit d'un type décimal."
    reponse: vrai
    explication: "`FLOAT` introduit des erreurs d'arrondi."
    phrase: "Pour de l'argent, préférer un type décimal."
---

## Définition

La **scale** (l'échelle) d'un type `NUMERIC(précision, scale)` est le nombre de chiffres après la virgule. Dans `NUMERIC(10,2)`, la précision 10 est le total de chiffres, et le 2 est la scale.

## Analogie

C'est une règle graduée : la précision est sa longueur totale, la scale le nombre de graduations après la virgule. L'analogie ne dit pas que toutes les bases appliquent la scale de la même façon.

## En pratique

```sql
CREATE TABLE prix (article TEXT, montant NUMERIC(10,2));
INSERT INTO prix VALUES ('Pain', 1.5), ('Lait', 1.20);
SELECT article, montant FROM prix;
-- PostgreSQL et MySQL arrondissent à 2 décimales ; SQLite ne l'impose pas.
```

## Pièges courants

- Confondre précision et scale : le premier nombre est le total.
- Supposer que SQLite contrôle la scale : il stocke la valeur telle quelle.

## À retenir

- `NUMERIC(précision, scale)`.
- La scale est le nombre de chiffres après la virgule.
- Pour de l'argent, un type décimal, pas `FLOAT`.
- Dans NUMERIC(10,2), le 2 est le nombre de chiffres après la virgule.
- Pour de l'argent, préférer un type décimal.
