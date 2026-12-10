---
mot: MERGETOOL
titre: mergetool
niveau: 2
voir_aussi: [CONFLIT, MARQUEUR, OURS, THEIRS]
docs:
  - titre: Documentation Git – git mergetool
    url: https://git-scm.com/docs/git-mergetool
defis:
  - affirmation: "`git mergetool` règle les conflits sans intervention."
    reponse: faux
    explication: "Il ouvre un outil : c'est toi qui choisis le résultat."
    phrase: "Oublier de régler l'outil : Git propose une liste et demande quoi utiliser."
  - affirmation: "Il affiche ta version, celle de l'autre et l'ancêtre."
    reponse: vrai
    explication: "Le résultat est construit à partir de ces trois-là."
    phrase: "À régler avec `merge.tool`."
---

## Définition

**`git mergetool`** ouvre un **outil graphique** (VS Code, Meld, KDiff3…) pour résoudre un conflit : il montre ta version, celle de l'autre et l'ancêtre commun, et construit le résultat.

## Analogie

Un tableau de comparaison côte à côte pour choisir la meilleure rédaction.

## En pratique

```bash
git config --global merge.tool vscode
git mergetool                      # ouvre l'outil pour chaque fichier en conflit
git commit                         # termine la fusion
```

## Pièges courants

- Oublier de régler l'outil : Git propose une liste et demande quoi utiliser.
- Laisser des fichiers `.orig` : ils s'ajoutent au dépôt si on n'y prend pas garde.

## À retenir

- Trois versions, une sortie.
- À régler avec `merge.tool`.
