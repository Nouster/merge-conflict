---
mot: WAIT
titre: Attente (wait event)
niveau: 3
voir_aussi: [LOCK, LATENCY, OLTP]
docs:
  - titre: Documentation PostgreSQL – Supervision et statistiques
    url: https://www.postgresql.org/docs/current/monitoring-stats.html
defis:
  - affirmation: "Une session « idle in transaction » ne retient aucun verrou, puisqu'elle ne fait rien."
    reponse: faux
    explication: "Elle garde ses verrous ouverts sans rien faire : c'est souvent la vraie cause du blocage."
    phrase: "Une session « idle in transaction » garde des verrous sans rien faire : c'est souvent la vraie cause."
  - affirmation: "wait_event dans pg_stat_activity indique ce que la session attend."
    reponse: vrai
    explication: "Un verrou, une E/S disque ou un client peuvent être la cause de l'attente."
    phrase: "wait_event dit ce que la session attend."
---

## Définition

Un processus est en **attente** quand il ne travaille pas : il attend un verrou, une E/S disque ou un client. La vue `pg_stat_activity` montre ces attentes dans la colonne `wait_event`.

## Analogie

Un embouteillage : on voit la cause (feu, accident, travaux), pas seulement le bouchon. L'analogie aide à chercher la cause avant de corriger.

## En pratique

```text
SELECT pid, wait_event_type, wait_event, query
FROM pg_stat_activity
WHERE wait_event IS NOT NULL;
```

## Pièges courants

- Une session « idle in transaction » garde des verrous sans rien faire : c'est souvent la vraie cause.
- Lire wait_event comme un bug : une attente est normale en petite dose ; il faut regarder ce qu'elle attend.

## À retenir

- wait_event dit ce que la session attend.
- Verrou = Lock ; E/S = disque.
- Diagnostiquer avant de corriger.
