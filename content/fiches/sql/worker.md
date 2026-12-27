---
mot: WORKER
titre: WORKER
niveau: 3
voir_aussi: [PARALLEL, PLANNER]
docs:
  - titre: PostgreSQL – Requêtes parallèles
    url: https://www.postgresql.org/docs/current/parallel-query.html
defis:
  - affirmation: "Le parallélisme de PostgreSQL utilise des workers qui travaillent sur la même requête."
    reponse: vrai
    explication: "Plusieurs processus lisent des morceaux de la même table, puis se rassemblent."
    phrase: "Plus de workers n'accélère pas toujours la requête."
  - affirmation: "Un worker est un processus qui relance la requête en cas d'erreur."
    reponse: faux
    explication: "Un worker exécute une part de la requête en parallèle ; il ne la relance pas."
    phrase: "Un worker exécute une part de la requête, en parallèle des autres."
---

## Définition

Un **worker** est un processus qui exécute une partie d'une requête en parallèle. PostgreSQL en lance plusieurs, sous la coordination d'un processus principal qui rassemble leurs résultats.

## Analogie

Une équipe de bénévoles qui trient chacun une caisse de documents : le chef de chantier récupère les piles et les additionne.

## En pratique

```text
Gather
  Workers Planned: 2
  Workers Launched: 2
```

## Pièges courants

- Plus de workers n'accélère pas toujours la requête : le gain dépend de la taille des données et des cœurs disponibles.
- Un worker n'est pas un nouveau client : il est lancé par le serveur pour une requête donnée.

## À retenir

- Un worker exécute une part de la requête, en parallèle des autres.
- Plus de workers n'accélère pas toujours la requête.
- `Workers Planned` est décidé par le planificateur.
- Le parallélisme convient aux grandes lectures.
