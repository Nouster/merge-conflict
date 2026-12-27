---
mot: TIMELINE
titre: TIMELINE
niveau: 2
voir_aussi: [SAUVEGARDE, RESTORE, WAL]
docs:
  - titre: Documentation PostgreSQL – Archivage continu et restauration
    url: https://www.postgresql.org/docs/current/continuous-archiving.html
defis:
  - affirmation: "Une restauration garde toujours la même timeline."
    reponse: faux
    explication: "Elle passe à un nouveau numéro pour séparer les deux histoires."
    phrase: "Croire qu'une restauration garde la même timeline : elle en crée une nouvelle."
  - affirmation: "La timeline identifie une branche d'historique du serveur."
    reponse: vrai
    explication: "Chaque branche a son numéro, qui permet de savoir quels journaux suivre."
    phrase: "La timeline identifie une branche d'historique du serveur."
---

## Définition

Dans PostgreSQL, la **timeline** est le numéro de la branche d'historique du serveur. Elle change après une restauration à un instant donné, pour que la nouvelle histoire ne se mélange pas avec l'ancienne.

## Analogie

Un document repris à un point précis après un retour arrière : même début, suite différente, et une autre version numérotée.

## En pratique

```text
-- PostgreSQL : numéro de timeline du dernier point de contrôle
SELECT timeline_id FROM pg_control_checkpoint();
```

## Pièges courants

- Croire qu'une restauration garde la même timeline : elle en crée une nouvelle.
- Confondre la timeline avec la date : deux branches peuvent contenir des données à des heures semblables.

## À retenir

- La timeline identifie une branche d'historique du serveur.
- Une restauration crée une nouvelle timeline.
