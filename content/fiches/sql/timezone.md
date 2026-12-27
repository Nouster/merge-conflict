---
mot: TIMEZONE
titre: TIMEZONE
niveau: 2
voir_aussi: [DATETIME, DATE, INTERVAL]
docs:
  - titre: Documentation PostgreSQL – types date et heure
    url: https://www.postgresql.org/docs/current/datatype-datetime.html
defis:
  - affirmation: "« Un `timestamp without time zone` garde le décalage horaire. »"
    reponse: faux
    explication: "Ce type ne garde aucun fuseau : c'est une heure brute."
    phrase: "Un `timestamp without time zone` ne garde aucun décalage horaire."
  - affirmation: "« Le fuseau réglé sur la session change l'heure affichée d'un `timestamptz`. »"
    reponse: vrai
    explication: "Le stockage garde l'instant ; seul l'affichage change."
    phrase: "Le fuseau réglé sur la session change l'heure affichée d'un `timestamptz`."
---

## Définition

Le **fuseau horaire** (*timezone*) fixe le décalage utilisé pour afficher une heure par rapport à UTC. Dans PostgreSQL, un `timestamptz` stocke un instant, et son affichage dépend du fuseau de la session.

## Analogie

Une réunion à 15 h à Paris : à Montréal, la même réunion s'affiche à une autre heure, sans changer d'instant.

## En pratique

```text
-- PostgreSQL
SET TIMEZONE = 'Europe/Paris';
SELECT TIMESTAMPTZ '2026-07-01 12:00:00+00';  -- affiché 14:00 à Paris
```

## Pièges courants

- Un `timestamp without time zone` ne garde aucun décalage horaire. Une heure sans fuseau reste ambiguë.
- SQLite n'a pas de type fuseau : il stocke du texte ou un nombre.

## À retenir

- Le fuseau réglé sur la session change l'heure affichée d'un `timestamptz`.
- L'instant stocké reste le même ; seul l'affichage change.
- Stocker en UTC, afficher dans le fuseau de l'utilisateur.
