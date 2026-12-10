---
mot: DEVELOP
titre: develop
niveau: 2
voir_aussi: [GITFLOW, MAIN, RELEASE, HOTFIX]
docs:
  - titre: Atlassian – Gitflow
    url: https://www.atlassian.com/fr/git/tutorials/comparing-workflows/gitflow-workflow
defis:
  - affirmation: "Dans Gitflow, `develop` porte les versions publiées."
    reponse: faux
    explication: "C'est `main` qui les porte ; `develop` rassemble le travail en cours."
    phrase: "Pousser directement sur `develop` sans revue : l'intégration devient un dépotoir."
  - affirmation: "Les branches de fonctionnalité partent de `develop` et y reviennent."
    reponse: vrai
    explication: "Elles n'atteignent `main` qu'à travers une release."
    phrase: "`main` = versions publiées."
---

## Définition

**`develop`** est la **branche d'intégration** du modèle Gitflow : les fonctionnalités terminées s'y rejoignent. Elle est **plus instable** que `main`, qui ne contient que les versions publiées.

## Analogie

L'atelier où l'on assemble les pièces, avant d'exposer le produit fini en vitrine.

## En pratique

```bash
git switch develop
git merge --no-ff feature/panier      # la fonction rejoint l'intégration
git branch --merged develop           # les branches déjà intégrées
```

## Pièges courants

- Pousser directement sur `develop` sans revue : l'intégration devient un dépotoir.
- La garder sans avoir de release : une stratégie plus simple suffirait.

## À retenir

- Intégration de Gitflow.
- `main` = versions publiées.
