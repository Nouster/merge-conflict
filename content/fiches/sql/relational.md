---
mot: RELATIONAL
titre: RELATIONAL
niveau: 1
voir_aussi: [RELATION, MCD, MERISE]
docs:
  - titre: Documentation PostgreSQL – Concepts de base
    url: https://www.postgresql.org/docs/current/tutorial-concepts.html
defis:
  - affirmation: "Le modèle relationnel stocke toutes les données dans un seul tableau géant."
    reponse: faux
    explication: "Il répartit les données dans plusieurs tables reliées entre elles."
    phrase: "Les données vivent dans des tables reliées par des clés."
  - affirmation: "Les tables sont reliées entre elles par des clés."
    reponse: vrai
    explication: "Une clé étrangère d'une table renvoie à la clé primaire d'une autre."
    phrase: "Une information n'est stockée qu'à un seul endroit."
---

## Définition

Le modèle **relationnel** range l'information dans des tables, en lignes et en colonnes, reliées entre elles par des clés. C'est le modèle sur lequel repose SQL.

## Analogie

C'est un classeur de fiches : une fiche « client » et des fiches « commande » portent le même numéro, ce qui permet de savoir qui a commandé quoi.

## En pratique

```text
client(id, nom)  <──  commande(id, client_id, total)
```

## Pièges courants

- Recopier le nom du client dans chaque commande : les copies finissent par diverger.
- Croire que le modèle relationnel exclut toute autre approche : les bases NoSQL, comme MongoDB, s'en passent.

## À retenir

- Les données vivent dans des tables reliées par des clés.
- Une information n'est stockée qu'à un seul endroit.
- SQL est le langage des bases relationnelles.
