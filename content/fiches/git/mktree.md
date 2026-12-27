---
mot: "MKTREE"
titre: "git mktree"
niveau: 3
voir_aussi: [LSTREE, WRITETREE]
docs:
  - titre: "Documentation Git – git mktree"
    url: https://git-scm.com/docs/git-mktree
defis:
  - affirmation: "`mktree` crée un commit."
    reponse: faux
    explication: "Il crée un arbre."
    phrase: "Fournir une liste mal tabulée."
  - affirmation: "Il faut ensuite `commit-tree`."
    reponse: vrai
    explication: "Il lit l'entrée standard."
    phrase: "Il lit l'entrée standard."
---

## Définition

**`git mktree`** **construit un arbre** à partir d'une liste au format de `ls-tree`.

## Analogie

Composer une table des matières à la main.

## En pratique

```bash
git ls-tree HEAD | git mktree
```

## Pièges courants

- Fournir une liste mal tabulée.
- Attendre un effet sur l'index.

## À retenir

- Il lit l'entrée standard.
- Il rend l'empreinte de l'arbre.
