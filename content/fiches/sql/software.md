---
mot: SOFTWARE
titre: SOFTWARE
niveau: 1
voir_aussi: [DATABASE, DRIVER, CONNEXION]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Le logiciel de base de données et les données sont une même chose."
    reponse: faux
    explication: "Le logiciel gère les données ; la base, c'est ce qu'il stocke et gère."
    phrase: "Le logiciel n'est pas la base : il la gère."
  - affirmation: "Un SGBD est un logiciel qui gère les données ; il n'est pas la base elle-même."
    reponse: vrai
    explication: "Le SGBD lit et écrit la base, il en est l'outil."
    phrase: "Un SGBD est le logiciel qui gère la base."
---

## Définition

Un **software**, en anglais, est un logiciel. En base de données, le logiciel est le SGBD, qui lit et écrit les données. Il est distinct de la base, qui contient les données.

## Analogie

Le logiciel de gestion d'une bibliothèque : il range et retrouve les livres, mais ce n'est pas le fonds lui-même.

## En pratique

```text
Logiciel serveur : PostgreSQL 16
Logiciel client  : DBeaver
```

## Pièges courants

- Confondre les versions : une même requête peut marcher sur une version et échouer sur une autre.
- Croire qu'installer un logiciel crée une base : il faut encore créer la base.

## À retenir

- Le logiciel n'est pas la base : il la gère.
- Un SGBD est le logiciel qui gère la base.
- Vérifier la version du logiciel utilisé.
