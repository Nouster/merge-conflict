---
mot: GRAPHE
titre: Graphe
niveau: 1
voir_aussi: [PARENT, BRANCHE, LOG, COMMIT]
docs:
  - titre: Documentation Git – git log
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "L'historique de Git est une simple ligne droite."
    reponse: faux
    explication: "C'est un graphe : les branches se séparent et se rejoignent."
    phrase: "Croire que l'historique est linéaire : avec des branches, plusieurs commits ont le même parent."
  - affirmation: "`git log --graph` dessine l'historique dans le terminal."
    reponse: vrai
    explication: "Chaque `*` est un commit."
    phrase: "Commits liés à leurs parents."
---

## Définition

L'historique de Git est un **graphe** : chaque commit **pointe vers son parent**, les branches se séparent et se rejoignent aux fusions.

## Analogie

Un arbre généalogique : chacun connaît ses parents, et les familles se mélangent.

## En pratique

```bash
git log --oneline --graph --all
# *   f3a Fusionne feature
# |\
# | * b2c Ajoute le panier
# * | a1d Corrige le titre
# |/
# * 9e0 Premier commit
```

## Pièges courants

- Croire que l'historique est linéaire : avec des branches, plusieurs commits ont le même parent.
- Réécrire un commit : tout ce qui en descend change aussi.

## À retenir

- Commits liés à leurs parents.
- `--graph` pour le visualiser.
