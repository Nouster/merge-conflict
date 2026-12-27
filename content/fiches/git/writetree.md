---
mot: "WRITETREE"
titre: "git write-tree"
niveau: 3
voir_aussi: [READTREE, HASHOBJECT]
docs:
  - titre: "Documentation Git – git write-tree"
    url: https://git-scm.com/docs/git-write-tree
defis:
  - affirmation: "`write-tree` lit les fichiers non indexés."
    reponse: faux
    explication: "Seulement l'index."
    phrase: "Croire qu'il crée un commit."
  - affirmation: "`git commit` fait cela en interne."
    reponse: vrai
    explication: "Il part de l'index."
    phrase: "Il part de l'index."
---

## Définition

**`git write-tree`** **enregistre l'index** sous forme d'arbre.

## Analogie

Photographier la table de préparation.

## En pratique

```bash
git write-tree
```

## Pièges courants

- Croire qu'il crée un commit.
- L'appeler avec des conflits non réglés.

## À retenir

- Il part de l'index.
- Il rend une empreinte d'arbre.
