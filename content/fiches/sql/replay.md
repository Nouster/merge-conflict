---
mot: REPLAY
titre: REPLAY (rejeu sur réplica)
niveau: 3
voir_aussi: [RECOVERY, PITR, RPO]
docs:
  - titre: Documentation PostgreSQL – Fonctions d'administration
    url: https://www.postgresql.org/docs/current/functions-admin.html
defis:
  - affirmation: "Une lecture sur un réplica est toujours à jour."
    reponse: faux
    explication: "Un réplica rejoue les modifications avec un délai : ses données peuvent être anciennes."
    phrase: "Une lecture sur un réplica en retard peut renvoyer des données anciennes."
  - affirmation: "Un retard ancien ne signifie pas toujours un retard réel."
    reponse: vrai
    explication: "Sans nouvelle transaction sur le principal, la dernière transaction rejouée reste la même."
    phrase: "Un retard ancien ne signifie pas toujours un retard réel : sans transaction sur le principal, la valeur ne bouge pas."
---

## Définition

Le **rejeu** (replay) est l'application, par un réplica, des modifications reçues du serveur principal. Le retard de réplication se mesure à partir de l'heure de la dernière transaction rejouée.

## Analogie

Un journaliste qui lit les dépêches avec un peu de retard : il sait à quelle heure remonte la dernière information reçue.

## En pratique

```text
-- Sur le réplica PostgreSQL
SELECT now() - pg_last_xact_replay_timestamp() AS retard;
```

## Pièges courants

- Un retard ancien ne signifie pas toujours un retard réel : sans transaction sur le principal, la valeur ne bouge pas.
- Une lecture sur un réplica en retard peut renvoyer des données anciennes.

## À retenir

- `pg_last_xact_replay_timestamp()` donne l'heure de la dernière transaction rejouée.
- Le réplica rejoue ce que le principal lui envoie.
- Surveiller le retard avant de lire sur un réplica.
