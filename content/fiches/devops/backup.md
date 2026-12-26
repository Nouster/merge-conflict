---
mot: BACKUP
titre: "Sauvegarde"
niveau: 1
voir_aussi: [REMOTE, STOP, DOMAIN]
docs:
  - titre: "www.postgresql.org – Sauvegarde"
    url: https://www.postgresql.org/docs/current/app-pgdump.html
defis:
  - affirmation: "Une sauvegarde doit être restaurée pour prouver qu'elle marche."
    reponse: vrai
    explication: "Elle vit ailleurs que l'original."
    phrase: "Une copie à part."
  - affirmation: "Une copie sur le même disque protège d'une panne de disque."
    reponse: faux
    explication: "La garder sur le même disque ne protège pas d'une panne."
    phrase: "Une sauvegarde jamais restaurée ne prouve rien."
---

## Définition

Une **sauvegarde** est une copie des données pour les restaurer après un incident. Elle vit ailleurs que l'original.

## Analogie

La photocopie des papiers importants, rangée chez un proche.

## En pratique

```bash
pg_dump shop > shop-2026.sql   # copie de la base
```

## Pièges courants

- Une sauvegarde jamais restaurée ne prouve rien.
- La garder sur le même disque ne protège pas d'une panne.

## À retenir

- Une copie à part.
- La restauration se teste.
