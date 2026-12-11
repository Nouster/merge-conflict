---
mot: RELATIONNEL
titre: Modèle relationnel
niveau: 1
voir_aussi: [TABLE, ETRANGERE, JOINTURE, NORMALISATION]
docs:
  - titre: Wikipédia – Modèle relationnel
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_relationnel
defis:
  - affirmation: "Recopier la même information dans plusieurs tables la fait finir par diverger."
    reponse: vrai
    explication: "Chaque information à un seul endroit."
    phrase: "Recopier les mêmes informations dans plusieurs tables : elles finissent par diverger."
  - affirmation: "On relie les tables par des noms plutôt que par des clés."
    reponse: faux
    explication: "On les relie par des clés."
    phrase: "Relier les tables par des noms plutôt que par des clés."
---

## Définition

Le **modèle relationnel**, proposé par Edgar F. Codd en 1970, range les données dans des **tables** (relations) reliées par des **clés**. Chaque information n'est stockée qu'à un seul endroit, et on la recombine à la lecture grâce aux **jointures**. PostgreSQL, MySQL, Oracle et SQLite sont des bases relationnelles.

## Analogie

Un classeur bien organisé : un intercalaire pour les clients, un pour les commandes, et sur chaque commande le numéro du client plutôt que toute sa fiche recopiée.

## En pratique

```sql
CREATE TABLE auteur (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE livre (
    id        INTEGER PRIMARY KEY,
    titre     TEXT NOT NULL,
    auteur_id INTEGER NOT NULL REFERENCES auteur(id)
);
INSERT INTO auteur VALUES (1, 'Robert C. Martin');
INSERT INTO livre VALUES (1, 'Clean Code', 1), (2, 'Clean Architecture', 1);
SELECT l.titre, a.nom FROM livre l JOIN auteur a ON a.id = l.auteur_id;
```

## Pièges courants

- Recopier les mêmes informations dans plusieurs tables : elles finissent par diverger.
- Tout mettre dans une seule grande table.
- Relier les tables par des noms plutôt que par des clés.

## À retenir

- Des tables reliées par des clés.
- Chaque information à un seul endroit.
- Les jointures recombinent à la lecture.
