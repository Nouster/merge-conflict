---
mot: CARTESIAN
titre: CARTESIAN
niveau: 2
voir_aussi: [CROSS, EQUIJOIN]
docs:
  - titre: Documentation PostgreSQL – expressions de table et jointures
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "Un produit cartésien est toujours une erreur de la base."
    reponse: faux
    explication: "Le résultat est correct, mais il grossit vite."
    phrase: "Croire qu'un produit cartésien est une erreur de la base : il est correct, mais le nombre de lignes grandit vite (n × m)."
  - affirmation: "Le produit cartésien de 3 lignes et 4 lignes donne 12 lignes."
    reponse: vrai
    explication: "Chaque ligne de la première table est associée à chaque ligne de la seconde."
    phrase: "3 lignes croisées avec 4 donnent 12 lignes"
---

## Définition

**Le produit cartésien** associe chaque ligne d'une table à chaque ligne d'une autre : 3 lignes croisées avec 4 donnent 12 lignes. En SQL, c'est ce que produit une jointure sans condition, écrite `CROSS JOIN` ou simplement avec une virgule dans le `FROM`.

## Analogie

Associer chaque chemise à chaque pantalon d'une garde-robe : on obtient toutes les tenues possibles. L'analogie s'arrête là : en base, on veut presque toujours une seule combinaison par ligne, pas toutes.

## En pratique

```sql
CREATE TABLE couleur (nom TEXT);
CREATE TABLE taille (nom TEXT);
INSERT INTO couleur VALUES ('rouge'), ('bleu');
INSERT INTO taille VALUES ('S'), ('M'), ('L');

SELECT couleur.nom AS couleur, taille.nom AS taille
FROM couleur
CROSS JOIN taille;
```

## Pièges courants

- Oublier la condition de jointure : `FROM a, b` sans `WHERE` renvoie toutes les combinaisons.
- Croire qu'un produit cartésien est une erreur de la base : il est correct, mais le nombre de lignes grandit vite (n × m).

## À retenir

- Une jointure sans condition donne un produit cartésien.
- Le nombre de lignes est le produit des deux tailles.
- Une jointure avec condition en est un sous-ensemble.
