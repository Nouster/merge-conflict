---
mot: DIFF
titre: git diff
niveau: 1
voir_aussi: [STATUS, ADD, LOG, CONFLICT]
docs:
  - titre: Documentation Git – git diff
    url: https://git-scm.com/docs/git-diff
defis:
  - affirmation: "`git diff` montre aussi les modifications déjà indexées."
    reponse: faux
    explication: "Il faut `--staged` pour les voir."
    phrase: "Ne regarder que `git diff` et oublier ce qui est déjà indexé (`--staged`)."
  - affirmation: "Dans un diff, `+` marque une ligne ajoutée et `-` une ligne supprimée."
    reponse: vrai
    explication: "C'est la convention de lecture."
    phrase: "`+` ajouté, `-` supprimé."
---

## Définition

**`git diff`** affiche les **différences** ligne par ligne : par défaut entre les fichiers de travail et l'index, avec `--staged` entre l'index et le dernier commit, ou entre deux commits ou deux branches. Les lignes ajoutées commencent par `+`, les lignes supprimées par `-`.

## Analogie

Le mode « suivi des modifications » d'un traitement de texte : ce qui a été ajouté et supprimé saute aux yeux, en couleur.

## En pratique

```bash
git diff                       # modifications pas encore indexées
git diff --staged              # ce qui partira dans le prochain commit
git diff main..feat/panier     # entre deux branches
git diff --stat                # résumé : fichiers et nombre de lignes
```

## Pièges courants

- Commiter sans relire le diff : des `System.out.println` de débogage partent avec.
- Ne regarder que `git diff` et oublier ce qui est déjà indexé (`--staged`).
- Comparer des fichiers binaires : le diff ne dit rien d'utile.

## À retenir

- `+` ajouté, `-` supprimé.
- `--staged` pour relire avant de commiter.
- Entre deux commits ou branches : `a..b`.
