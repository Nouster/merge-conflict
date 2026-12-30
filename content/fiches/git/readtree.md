---
mot: "READTREE"
titre: "git read-tree"
niveau: 3
voir_aussi: [WRITETREE, MKTREE]
docs:
  - titre: "Documentation Git – git read-tree"
    url: https://git-scm.com/docs/git-read-tree
defis:
  - affirmation: "`read-tree` modifie HEAD."
    reponse: faux
    explication: "Il n'y touche pas."
    phrase: "L'utiliser sans savoir qu'il remplace l'index."
  - affirmation: "C'est une commande de plomberie."
    reponse: vrai
    explication: "Il travaille sur l'index."
    phrase: "Il travaille sur l'index."
---

## Définition

**`git read-tree`** **charge un arbre** dans l'index.

## Analogie

Poser une photo du projet sur la table de préparation.

## En pratique

```bash
git read-tree HEAD
```

## Pièges courants

- L'utiliser sans savoir qu'il remplace l'index.
- Attendre une mise à jour des fichiers.

## À retenir

- Il travaille sur l'index.
- `-m` fait une fusion d'arbres.
