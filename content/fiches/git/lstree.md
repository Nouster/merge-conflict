---
mot: "LSTREE"
titre: "git ls-tree"
niveau: 3
voir_aussi: [MKTREE, LSFILES]
docs:
  - titre: "Documentation Git – git ls-tree"
    url: https://git-scm.com/docs/git-ls-tree
defis:
  - affirmation: "`ls-tree` liste les fichiers non suivis."
    reponse: faux
    explication: "Seulement ceux de l'arbre."
    phrase: "Le confondre avec `ls-files`, qui lit l'index."
  - affirmation: "C'est de la plomberie."
    reponse: vrai
    explication: "Il montre modes, types et empreintes."
    phrase: "Il montre modes, types et empreintes."
---

## Définition

**`git ls-tree`** **liste le contenu d'un arbre**.

## Analogie

Lire la table des matières d'un commit.

## En pratique

```bash
git ls-tree HEAD src/
git ls-tree -r --name-only HEAD
```

## Pièges courants

- Le confondre avec `ls-files`, qui lit l'index.
- Oublier `-r` pour descendre.

## À retenir

- Il montre modes, types et empreintes.
- Aucun checkout n'est nécessaire.
