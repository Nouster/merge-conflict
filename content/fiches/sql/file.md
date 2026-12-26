---
mot: FILE
titre: FILE
niveau: 1
voir_aussi: [DISK, DUMP, EXPORT]
docs:
  - titre: Documentation SQLite – À propos de SQLite
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Une table et un fichier sont la même chose."
    reponse: faux
    explication: "Une table est une structure logique ; le fichier est un support sur disque."
    phrase: "Une table est une structure logique, distincte du fichier qui la stocke."
  - affirmation: "SQLite stocke toute une base dans un seul fichier."
    reponse: vrai
    explication: "Une base SQLite est un fichier unique, par exemple boutique.db."
    phrase: "SQLite stocke une base dans un seul fichier."
---

## Définition

Un **file**, en anglais, est un fichier sur le disque. En SQL, on parle souvent du fichier qui contient la base : avec SQLite, toute la base tient dans un seul fichier.

## Analogie

Un classeur qui contient tous les dossiers de l'entreprise : le classeur est le fichier, les dossiers sont les tables.

## En pratique

```text
boutique.db     ← une base SQLite entière dans un seul fichier
```

## Pièges courants

- Copier le fichier `.db` pendant qu'il est utilisé : la copie peut être incohérente.
- Croire que chaque table a son propre fichier : en SQLite, elles partagent le même.

## À retenir

- Une table est une structure logique, distincte du fichier qui la stocke.
- SQLite stocke une base dans un seul fichier.
- Le fichier est un support sur disque.
