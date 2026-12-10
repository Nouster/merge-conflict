---
mot: DIAGRAMME
titre: Diagramme de données
niveau: 2
voir_aussi: [MCD, ENTITE, SCHEMA]
docs:
  - titre: Wikipédia – Modèle entité-association
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_entit%C3%A9-association
defis:
  - affirmation: "Un diagramme se dessine après avoir écrit les tables."
    reponse: faux
    explication: "On le dessine avant, pour voir les erreurs tôt."
    phrase: "On dessine le diagramme avant d'écrire le SQL."
  - affirmation: "Un diagramme montre les entités et leurs liens avec les cardinalités."
    reponse: vrai
    explication: "Des boîtes, des traits, des nombres."
    phrase: "Un diagramme montre les entités, leurs liens et les cardinalités."
---

## Définition

Un **diagramme** de données dessine le modèle : des **boîtes** pour les entités ou tables, des **traits** pour les liens, avec leurs cardinalités. On le fait **avant** d'écrire le SQL.

## Analogie

Le plan d'une maison : on déplace un mur au crayon, pas au marteau-piqueur.

## En pratique

```sql
-- Le diagramme « CLIENT 1 —— 0,n COMMANDE » s'écrit :
CREATE TABLE client (id INTEGER PRIMARY KEY);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id));
```

## Pièges courants

- Le laisser vieillir : un diagramme faux trompe plus qu'aucun diagramme.
- Y mettre tous les détails techniques : il doit rester lisible.

## À retenir

- On dessine le diagramme avant d'écrire le SQL.
- Un diagramme montre les entités, leurs liens et les cardinalités.
