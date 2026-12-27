---
mot: PITR
titre: PITR (restauration à un instant précis)
niveau: 3
voir_aussi: [RECOVERY, REPLAY, RPO]
docs:
  - titre: Documentation PostgreSQL – Archivage continu et PITR
    url: https://www.postgresql.org/docs/current/continuous-archiving.html
defis:
  - affirmation: "Une sauvegarde de base suffit pour revenir à n'importe quelle minute."
    reponse: faux
    explication: "Il faut aussi rejouer les journaux archivés après la sauvegarde."
    phrase: "Une sauvegarde seule ne suffit pas : il faut aussi les journaux archivés entre cette sauvegarde et l'instant voulu."
  - affirmation: "L'instant cible doit précéder l'erreur."
    reponse: vrai
    explication: "Viser après l'erreur reprendrait aussi l'erreur."
    phrase: "L'instant cible doit précéder l'erreur : une suppression faite à 14 h 03 se corrige en visant 14 h 02."
---

## Définition

La **restauration à un instant précis** (PITR) remet la base dans l'état où elle était à une date donnée. Elle part d'une sauvegarde de base et rejoue les journaux de transactions (WAL) archivés jusqu'à cet instant.

## Analogie

Revenir à une sauvegarde de jeu vidéo à 14 h 02, puis rejouer toutes les actions faites jusque-là.

## En pratique

```text
# PostgreSQL 12 et plus : restaurer la sauvegarde de base, puis
# dans postgresql.conf (un fichier recovery.signal lance la restauration) :
restore_command = 'cp /archives/%f %p'
recovery_target_time = '2026-12-27 14:02:00'
```

## Pièges courants

- Une sauvegarde seule ne suffit pas : il faut aussi les journaux archivés entre cette sauvegarde et l'instant voulu.
- L'instant cible doit précéder l'erreur : une suppression faite à 14 h 03 se corrige en visant 14 h 02.

## À retenir

- Sauvegarde de base + journaux archivés = restauration à un instant donné.
- `recovery_target_time` fixe l'instant d'arrêt de la restauration.
- Tester la restauration sur une machine à part.
