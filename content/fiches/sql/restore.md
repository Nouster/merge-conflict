---
mot: RESTORE
titre: RESTORE
niveau: 1
voir_aussi: [SAUVEGARDE, DUMP, EXPORT]
docs:
  - titre: Documentation SQLite – Interface en ligne de commande
    url: https://www.sqlite.org/cli.html
defis:
  - affirmation: "Restaurer une sauvegarde ne remplace pas les données actuelles."
    reponse: faux
    explication: "La restauration écrase le contenu présent : il faut sauvegarder avant."
    phrase: "Restaurer remplace le contenu."
  - affirmation: "Une sauvegarde qui n'a jamais été restaurée en test n'est pas une garantie sûre."
    reponse: vrai
    explication: "On ne sait pas qu'elle fonctionne tant qu'on ne l'a pas essayée."
    phrase: "Croire qu'une sauvegarde existe parce qu'un fichier est là : il faut la tester."
---

## Définition

**Restaurer** (restore) consiste à recharger une base à partir d'une **sauvegarde**. Avec l'outil `sqlite3`, la commande `.restore` lit un fichier de sauvegarde et remplace le contenu de la base.

## Analogie

Recopier un cahier de brouillon sur le cahier final : ce qui était écrit sur le cahier final disparaît.

## En pratique

```text
sqlite3 boutique.db ".backup sauvegarde.db"
sqlite3 boutique.db ".restore sauvegarde.db"
```

## Pièges courants

- Restaurer sur la mauvaise base sans sauvegarder la version actuelle.
- Croire qu'une sauvegarde existe parce qu'un fichier est là : il faut la tester.

## À retenir

- Restaurer remplace le contenu.
- Sauvegarder avant de restaurer.
- Tester régulièrement ses sauvegardes.
