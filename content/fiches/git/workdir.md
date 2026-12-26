---
mot: "WORKDIR"
titre: "Répertoire de travail"
niveau: 3
voir_aussi: [GITDIR, WORKTREE]
docs:
  - titre: "Documentation Git – Répertoire de travail"
    url: https://git-scm.com/docs/git
defis:
  - affirmation: "Un dépôt nu a des fichiers de travail."
    reponse: faux
    explication: "Il n'en a aucun."
    phrase: "Confondre ce dossier et `.git`."
  - affirmation: "`--work-tree` le désigne."
    reponse: vrai
    explication: "`-C` change de dossier."
    phrase: "`-C` change de dossier."
---

## Définition

Le **répertoire de travail** contient les **fichiers extraits** que l'on modifie.

## Analogie

L'établi, à côté de la réserve.

## En pratique

```bash
git rev-parse --show-toplevel
git -C ../projet status
```

## Pièges courants

- Confondre ce dossier et `.git`.
- Lancer un script depuis le mauvais dossier.

## À retenir

- `-C` change de dossier.
- Un dépôt nu n'en a pas.
