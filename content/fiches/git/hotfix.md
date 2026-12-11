---
mot: HOTFIX
titre: Hotfix
niveau: 2
voir_aussi: [GITFLOW, MAIN, RELEASE, DEVELOP]
docs:
  - titre: Atlassian – Gitflow
    url: https://www.atlassian.com/fr/git/tutorials/comparing-workflows/gitflow-workflow
defis:
  - affirmation: "Un hotfix part de `develop`."
    reponse: faux
    explication: "Il part de `main`, la version en production."
    phrase: "Oublier de le reporter dans `develop` : le bug réapparaît avec la version suivante."
  - affirmation: "Un hotfix doit être reporté dans `develop`."
    reponse: vrai
    explication: "Sinon le bug revient à la prochaine release."
    phrase: "Un seul bug."
---

## Définition

Un **hotfix** est un **correctif urgent** d'un bug en production. On le crée **à partir de `main`**, on le fusionne dans `main`, puis on le **reporte dans `develop`**.

## Analogie

Une réparation de dépannage : on ne refait pas la maison, on bouche la fuite tout de suite.

## En pratique

```bash
git switch -c hotfix/1.4.1 main
git commit -am "Corrige le calcul de la TVA"
git switch main && git merge --no-ff hotfix/1.4.1
git tag v1.4.1
git switch develop && git merge --no-ff hotfix/1.4.1
```

## Pièges courants

- Oublier de le reporter dans `develop` : le bug réapparaît avec la version suivante.
- En faire un prétexte pour livrer des nouveautés : un hotfix ne corrige qu'un bug.

## À retenir

- Part de `main`, revient dans `main` et `develop`.
- Un seul bug.
