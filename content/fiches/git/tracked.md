---
mot: TRACKED
titre: Fichier suivi
niveau: 1
voir_aussi: [UNTRACKED, STAGED, GITIGNORE, STATUS]
docs:
  - titre: Documentation Git – git status
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "Tous les fichiers du dossier sont suivis dès `git init`."
    reponse: faux
    explication: "Un fichier n'est suivi qu'après un `git add` et un commit."
    phrase: "Ajouter un fichier déjà suivi à `.gitignore` : il continue d'être suivi."
  - affirmation: "Ajouter un fichier à `.gitignore` ne l'arrête pas d'être suivi s'il l'est déjà."
    reponse: vrai
    explication: "Il faut d'abord le retirer de l'index."
    phrase: "`git ls-files` les liste."
---

## Définition

Un fichier **suivi** (*tracked*) est un fichier que Git connaît : il figure dans le dernier commit ou dans l'index. Ses modifications apparaissent dans `git status`.

## Analogie

Un élève inscrit sur la liste d'appel : on remarque s'il manque ou s'il change.

## En pratique

```bash
git ls-files               # liste les fichiers suivis
git rm --cached secret.txt # arrête de le suivre sans le supprimer du disque
```

## Pièges courants

- Ajouter un fichier déjà suivi à `.gitignore` : il continue d'être suivi.
- Croire qu'un fichier non suivi est sauvegardé.

## À retenir

- Suivi = connu de Git.
- `git ls-files` les liste.
