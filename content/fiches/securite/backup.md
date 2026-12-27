---
mot: BACKUP
titre: "Sauvegarde"
niveau: 1
voir_aussi: [RANSOMWARE, CLOUD]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Une copie sur le même disque protège d'une panne de ce disque."
    reponse: faux
    explication: "Elle disparaît avec lui."
    phrase: "Une sauvegarde doit être séparée de l'original."
  - affirmation: "Une copie hors ligne résiste mieux à un rançongiciel."
    reponse: vrai
    explication: "Le programme ne peut pas l'atteindre."
    phrase: "Une sauvegarde non testée n'est pas fiable."
---

## Définition

Un **backup** est une **copie de secours** des données, conservée à part, pour les restaurer après une panne, une erreur ou un rançongiciel.

## Analogie

Le double des clés gardé chez un voisin.

## En pratique

```bash
# Archiver un dossier avec la date dans le nom
tar -czf "sauvegarde-$(date +%F).tar.gz" documents/
```

## Pièges courants

- Garder la seule copie sur le même disque que l'original.
- Ne jamais essayer de restaurer.

## À retenir

- Une sauvegarde doit être séparée de l'original.
- Une sauvegarde non testée n'est pas fiable.
