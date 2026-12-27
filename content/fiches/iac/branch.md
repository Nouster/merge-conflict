---
mot: BRANCH
titre: "Branche Git"
niveau: 2
voir_aussi: [GITOPS, ARGOCD]
docs:
  - titre: "Git – les branches"
    url: https://git-scm.com/book/fr/v2/Les-branches-avec-Git-Les-branches-en-bref
defis:
  - affirmation: "Créer une branche copie tous les fichiers du projet."
    reponse: faux
    explication: "Une branche n'est qu'un pointeur vers un commit."
    phrase: "La confondre avec un tag, qui ne bouge pas."
  - affirmation: "Un outil GitOps peut suivre une branche et déployer ses nouveaux commits."
    reponse: vrai
    explication: "La cible est alors mobile."
    phrase: "Un pointeur mobile."
---

## Définition

Une **branche** est une **ligne de développement** : un pointeur qui avance à chaque commit. Un outil GitOps peut en suivre une.

## Analogie

Un marque-page qui se déplace à mesure que l'on écrit la suite de l'histoire.

## En pratique

```bash
git switch -c essai   # crée la branche et s'y place
git commit -am "test"
```

## Pièges courants

- La confondre avec un tag, qui ne bouge pas.
- Suivre `main` en production sans relecture.

## À retenir

- Un pointeur mobile.
- Un tag reste fixe.
