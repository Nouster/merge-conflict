---
mot: ROW
titre: ROW
niveau: 1
voir_aussi: [TABLE, TUPLE, WHERE]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Une ligne contient toujours la valeur d'une seule colonne."
    reponse: faux
    explication: "Une ligne contient une valeur par colonne de la table."
    phrase: "Une ligne contient une valeur par colonne."
  - affirmation: "Une ligne regroupe une valeur par colonne pour un même objet."
    reponse: vrai
    explication: "Par exemple, un produit a son nom et son prix sur la même ligne."
    phrase: "Une ligne regroupe une valeur par colonne pour un même objet."
---

## Définition

Une **ligne** (*row*, en anglais) est une entrée d'une table : elle regroupe une valeur par colonne pour un même objet. Une table contient autant de lignes que d'objets enregistrés.

## Analogie

Une ligne d'un tableur : sur une même ligne, les cellules concernent la même personne ou le même article.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT, prix REAL);
INSERT INTO produit (nom, prix) VALUES ('stylo', 1.2);
SELECT id, nom, prix FROM produit WHERE id = 1;
```

## Pièges courants

- Compter sur l'ordre des lignes sans `ORDER BY` : il n'est pas garanti.
- Confondre ligne et colonne : une colonne contient une même information pour toutes les lignes.

## À retenir

- Une ligne contient une valeur par colonne.
- Une ligne regroupe une valeur par colonne pour un même objet.
- Sans ORDER BY, l'ordre des lignes n'est pas garanti.
