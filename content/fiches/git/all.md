---
mot: "ALL"
titre: "--all"
niveau: 1
voir_aussi: [BRANCH, LOG]
docs:
  - titre: "Documentation Git – --all"
    url: https://git-scm.com/docs/git-branch
defis:
  - affirmation: "`git log` sans option affiche toutes les branches."
    reponse: faux
    explication: "Par défaut il part de la branche courante."
    phrase: "Croire qu'une branche a disparu parce que `git log` sans `--all` ne la montre pas."
  - affirmation: "`git branch --all` liste aussi les branches de suivi distantes."
    reponse: vrai
    explication: "`--all` élargit la commande à toutes les branches ou à tous les fichiers."
    phrase: "`--all` élargit la commande à toutes les branches ou à tous les fichiers."
---

## Définition

**`--all`** élargit une commande : toutes les références pour `log`, tous les dépôts distants pour `fetch`, branches locales et distantes pour `branch`.

## Analogie

Allumer toutes les lumières au lieu d'une seule pièce.

## En pratique

```bash
git log --oneline --all
git branch --all
git fetch --all
```

## Pièges courants

- Croire qu'une branche a disparu parce que `git log` sans `--all` ne la montre pas.
- Confondre `git add --all` avec une option d'envoi : elle ne publie rien.

## À retenir

- `--all` élargit la commande à toutes les branches ou à tous les fichiers.
- `git branch -a` en est la forme courte.
