---
mot: "GITDIR"
titre: "GIT_DIR"
niveau: 3
voir_aussi: [WORKTREE, REPAIR]
docs:
  - titre: "Documentation Git – GIT_DIR"
    url: https://git-scm.com/docs/gitrepository-layout
defis:
  - affirmation: "Le gitdir est toujours un dossier nommé .git dans le projet."
    reponse: faux
    explication: "Il peut être ailleurs."
    phrase: "Copier un worktree sans son gitdir."
  - affirmation: "`--git-dir` le désigne."
    reponse: vrai
    explication: "`.git` peut n'être qu'un fichier."
    phrase: "`.git` peut n'être qu'un fichier."
---

## Définition

Le **gitdir** est le **dossier qui contient la base** du dépôt.

## Analogie

La salle des archives.

## En pratique

```bash
git rev-parse --git-dir
cat .git
```

## Pièges courants

- Copier un worktree sans son gitdir.
- Modifier ces fichiers à la main.

## À retenir

- `.git` peut n'être qu'un fichier.
- `includeIf` peut le tester.
