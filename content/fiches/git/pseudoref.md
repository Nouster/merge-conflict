---
mot: "PSEUDOREF"
titre: "Pseudo-référence"
niveau: 3
voir_aussi: [SYMREF, REWIND]
docs:
  - titre: "Documentation Git – Pseudo-référence"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Une pseudoref est une branche."
    reponse: faux
    explication: "Elle n'en est pas une."
    phrase: "Compter sur `ORIG_HEAD` longtemps après."
  - affirmation: "`rev-parse` la lit."
    reponse: vrai
    explication: "Elle vit à la racine du gitdir."
    phrase: "Elle vit à la racine du gitdir."
---

## Définition

Une **pseudoref** est un fichier spécial comme **`MERGE_HEAD`** ou `FETCH_HEAD`, hors de `refs/`.

## Analogie

Un marque-page temporaire.

## En pratique

```bash
cat .git/FETCH_HEAD
git rev-parse ORIG_HEAD
```

## Pièges courants

- Compter sur `ORIG_HEAD` longtemps après.
- La supprimer pendant une opération.

## À retenir

- Elle vit à la racine du gitdir.
- Elle est liée à une opération.
