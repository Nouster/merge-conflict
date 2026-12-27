---
mot: DATA
titre: DATA
niveau: 1
voir_aussi: [TABLE, SCHEMA, TYPE]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Une cellule peut contenir une liste de valeurs en SQL classique."
    reponse: faux
    explication: "Une cellule contient une seule valeur ; la liste se range dans une autre table."
    phrase: "Une cellule contient une seule valeur."
  - affirmation: "Une donnée prend son sens grâce à la colonne qui la porte."
    reponse: vrai
    explication: "La colonne donne le nom, le type et le rôle de la valeur."
    phrase: "Une donnée vit dans une cellule, sous une colonne."
---

## Définition

Les **données** sont les informations que la base conserve, rangées en lignes et en colonnes. Chaque donnée a un type et appartient à une colonne qui en précise le sens.

## Analogie

C'est comme les cases d'un tableur : la valeur `12,50` ne dit rien seule, mais sous l'en-tête « prix » elle prend son sens.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT, prix REAL);
INSERT INTO produit (id, nom, prix) VALUES (1, 'Stylo', 1.5), (2, 'Cahier', 3.2);

SELECT nom, prix
FROM produit
WHERE prix < 2;
```

## Pièges courants

- Mettre plusieurs valeurs dans une même cellule, par exemple `rouge,bleu`.
- Confondre les données, qui changent, et la structure des tables, qui les décrit.

## À retenir

- Une donnée vit dans une cellule, sous une colonne.
- Une cellule contient une seule valeur.
- Le type de la colonne protège la qualité des données.
