---
mot: REPLICA
titre: Réplique
niveau: 3
voir_aussi: [SHARDING, SAUVEGARDE, TRANSACTION]
docs:
  - titre: Documentation PostgreSQL – Haute disponibilité et réplication
    url: https://www.postgresql.org/docs/current/high-availability.html
defis:
  - affirmation: "Une réplique est toujours exactement à jour."
    reponse: faux
    explication: "Elle peut avoir un léger retard sur la base principale."
    phrase: "Une réplique peut avoir un léger retard."
  - affirmation: "Une réplique en lecture seule soulage la base principale des `SELECT`."
    reponse: vrai
    explication: "Les écritures restent sur la principale."
    phrase: "Une réplique en lecture soulage la base principale."
---

## Définition

Une **réplique** est une **copie** de la base, tenue à jour en recevant les changements de la base principale. On l'interroge en **lecture** pour répartir la charge, ou on la promeut si la principale tombe.

## Analogie

Un miroir dans une salle de danse : il montre tout, avec un instant de retard dans certains cas.

## En pratique

```bash
# PostgreSQL : demander à une réplique son retard sur la base principale
psql -h replique -d boutique -c "SELECT now() - pg_last_xact_replay_timestamp() AS retard;"
```

## Pièges courants

- Relire sur la réplique ce qu'on vient d'écrire : la ligne n'y est peut-être pas encore.
- Prendre une réplique pour une sauvegarde : un `DELETE` par erreur y est copié aussi.

## À retenir

- Une réplique en lecture soulage la base principale.
- Une réplique peut avoir un léger retard.
