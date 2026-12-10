---
mot: MCD
titre: MCD
niveau: 2
voir_aussi: [MERISE, ENTITE, CARDINALITE]
docs:
  - titre: Wikipédia – Modèle conceptuel des données
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_conceptuel_des_donn%C3%A9es
defis:
  - affirmation: "Un MCD contient déjà les clés étrangères."
    reponse: faux
    explication: "Il ne parle que d'entités et d'associations ; les clés viennent au MLD."
    phrase: "Un MCD parle d'entités et d'associations, pas de tables."
  - affirmation: "Un MCD se lit avec quelqu'un du métier, sans parler de SQL."
    reponse: vrai
    explication: "C'est son intérêt."
    phrase: "Un MCD se lit avec quelqu'un du métier."
---

## Définition

Le **MCD** (*modèle conceptuel de données*) décrit les **entités**, leurs **propriétés** et leurs **associations**, avec les cardinalités, **sans parler de tables** ni de SQL.

## Analogie

Le croquis d'un architecte avec le client : les pièces et leurs liens, pas encore les tuyaux.

## En pratique

```sql
-- MCD : CLIENT (0,n) — passer — (1,1) COMMANDE
-- Traduit en tables (MLD) :
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES client(id));
```

## Pièges courants

- Y mettre des clés étrangères : c'est déjà le modèle logique.
- Le faire seul, sans quelqu'un qui connaît le métier.

## À retenir

- Un MCD parle d'entités et d'associations, pas de tables.
- Un MCD se lit avec quelqu'un du métier.
