---
mot: GREP
titre: Git grep
niveau: 3
voir_aussi: [LOG, SHOW, GITIGNORE]
docs:
  - titre: Documentation Git – git grep
    url: https://git-scm.com/docs/git-grep
---

## Définition

**`git grep`** cherche un texte dans les **fichiers suivis** par Git, ou dans ceux d'une **ancienne version**. Elle ignore d'office ce que `.gitignore` exclut, d'où sa vitesse sur un gros projet.

## Analogie

Chercher un mot dans les livres de sa bibliothèque, sans fouiller les cartons du grenier.

## En pratique

```bash
git grep -n "TODO"            # fichier:ligne:texte
git grep "tva" v1.2.0         # dans le code de la version 1.2.0
git grep -c "@Test" -- "*.java"
```

## Pièges courants

- Croire qu'elle cherche dans les fichiers non suivis : il faut `--untracked`.
- La confondre avec `git log -S`, qui cherche le commit qui a ajouté ou retiré un texte.

## À retenir

- Cherche dans les fichiers suivis.
- Marche sur n'importe quelle version.
- `-n` pour les numéros de ligne.
