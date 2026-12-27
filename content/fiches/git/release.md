---
mot: RELEASE
titre: Release
niveau: 1
voir_aussi: [TAG, HOTFIX, SEMVER]
docs:
  - titre: Atlassian – Gitflow
    url: https://www.atlassian.com/fr/git/tutorials/comparing-workflows/gitflow-workflow
defis:
  - affirmation: "Sur une branche `release`, on ajoute encore des fonctionnalités."
    reponse: faux
    explication: "On n'y fait que des corrections : c'est une branche de stabilisation."
    phrase: "Y ajouter de nouvelles fonctions : on ne stabilise plus."
  - affirmation: "Une release se tague une fois fusionnée dans `main`."
    reponse: vrai
    explication: "Par exemple `v1.4.0`."
    phrase: "Fusion dans `main` puis tag."
---

## Définition

Une **release** est une **version publiée** d'un logiciel, avec ses notes. Certaines équipes la préparent sur une **branche release** : on la fige, on n'y corrige que des bugs, puis on la fusionne dans `main` et on la **tague**.

## Analogie

La dernière relecture avant l'impression : on corrige les coquilles, on n'ajoute plus de chapitres.

## En pratique

```bash
git switch -c release/1.4.0 develop
git commit -am "Corrige une coquille"
git switch main && git merge --no-ff release/1.4.0
git tag -a v1.4.0 -m "Version 1.4.0"
```

## Pièges courants

- Y ajouter de nouvelles fonctions : on ne stabilise plus.
- Oublier de fusionner aussi vers `develop` : les corrections de dernière minute sont perdues.

## À retenir

- Stabilisation, pas de nouveautés.
- Fusion dans `main` puis tag.
