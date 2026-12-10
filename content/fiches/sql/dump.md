---
mot: DUMP
titre: Dump
niveau: 3
voir_aussi: [SAUVEGARDE, MIGRATION, SCHEMA]
docs:
  - titre: Documentation SQLite – L'outil en ligne de commande
    url: https://www.sqlite.org/cli.html#converting_an_entire_database_to_a_text_file
defis:
  - affirmation: "Un dump ne contient que les données, pas la structure."
    reponse: faux
    explication: "Il contient les `CREATE` et les `INSERT`."
    phrase: "Un dump contient les `CREATE` et les `INSERT`."
  - affirmation: "Un dump se relit dans une base vide pour la recréer."
    reponse: vrai
    explication: "C'est un script SQL."
    phrase: "Un dump se relit dans une base vide pour la recréer."
---

## Définition

Un **dump** est un **export complet en SQL** : les `CREATE TABLE` puis les `INSERT` de toutes les lignes. Rejoué dans une base vide, il la recrée. `sqlite3 app.db .dump` ou `pg_dump` le produisent.

## Analogie

La recette complète d'un gâteau, ingrédients compris : on peut le refaire n'importe où.

## En pratique

```bash
sqlite3 boutique.db .dump > boutique.sql      # exporter
sqlite3 copie.db < boutique.sql               # recréer ailleurs
pg_dump -d boutique -f boutique.sql           # même idée avec PostgreSQL
```

## Pièges courants

- Le garder sur le même disque que la base.
- Le recharger dans une base qui contient déjà les tables : erreurs ou doublons.

## À retenir

- Un dump contient les `CREATE` et les `INSERT`.
- Un dump se relit dans une base vide pour la recréer.
