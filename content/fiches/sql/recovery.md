---
mot: RECOVERY
titre: RECOVERY (mode de récupération)
niveau: 3
voir_aussi: [OUTAGE, PITR, REPLAY]
docs:
  - titre: Documentation PostgreSQL – Archivage continu et PITR
    url: https://www.postgresql.org/docs/current/continuous-archiving.html
defis:
  - affirmation: "Le mode de récupération signale une panne définitive des données."
    reponse: faux
    explication: "Le serveur rejoue ses journaux ; une fois fini, il accepte à nouveau les connexions."
    phrase: "Ce message n'est pas une panne définitive : il faut attendre la fin du rejeu, puis relire les journaux."
  - affirmation: "Le temps de rejeu grandit avec le volume de WAL écrit depuis le dernier checkpoint."
    reponse: vrai
    explication: "Plus il y a de journaux à rejouer, plus la récupération dure."
    phrase: "Le temps de rejeu grandit avec le volume de WAL écrit depuis le dernier point de contrôle (checkpoint)."
---

## Définition

Le **mode de récupération** (recovery) est l'état où PostgreSQL rejoue ses journaux après un arrêt brutal ou une restauration. Pendant ce temps, les clients reçoivent un refus de connexion ou de requête.

## Analogie

Un chef qui relit son cahier de bord après une coupure de courant pour remettre les dossiers à jour, avant de recevoir des clients.

## En pratique

```text
FATAL:  the database system is in recovery mode
-- Le serveur rejoue les journaux : attendre la fin, puis lire les messages LOG
```

## Pièges courants

- Ce message n'est pas une panne définitive : il faut attendre la fin du rejeu, puis relire les journaux.
- Le temps de rejeu grandit avec le volume de WAL écrit depuis le dernier point de contrôle (checkpoint).

## À retenir

- Pendant la récupération, les écritures ne sont pas acceptées.
- Un checkpoint plus fréquent raccourcit le rejeu après un arrêt.
- Les messages `LOG` racontent l'avancement de la récupération.
