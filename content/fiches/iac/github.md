---
mot: GITHUB
titre: "GitHub"
niveau: 2
voir_aussi: [BRANCH, GITOPS]
docs:
  - titre: "Documentation de GitHub"
    url: https://docs.github.com/fr/get-started
defis:
  - affirmation: "Git et GitHub désignent le même outil."
    reponse: faux
    explication: "Git gère les versions, GitHub héberge les dépôts."
    phrase: "Croire qu'il faut GitHub pour utiliser Git."
  - affirmation: "Une pull request permet de relire un changement avant de le fusionner."
    reponse: vrai
    explication: "C'est le cœur du travail en équipe."
    phrase: "On propose par pull request."
---

## Définition

**GitHub** est une **forge** : elle héberge des dépôts Git et ajoute **pull requests**, tickets et automatisation.

## Analogie

Une bibliothèque partagée où chaque modification est relue avant de rejoindre les rayons.

## En pratique

```bash
git clone https://github.com/org/infra.git   # copie le dépôt hébergé
git push origin essai
```

## Pièges courants

- Croire qu'il faut GitHub pour utiliser Git.
- Pousser un secret : il reste dans l'historique.

## À retenir

- Héberge des dépôts Git.
- On propose par pull request.
