---
mot: ACTIVE
titre: Branche active
niveau: 1
voir_aussi: [BRANCHE, SWITCH, MAIN, COMMIT]
docs:
  - titre: Documentation Git – git branch
    url: https://git-scm.com/docs/git-branch
defis:
  - affirmation: "On peut avoir deux branches actives en même temps dans un dépôt."
    reponse: faux
    explication: "Une seule : celle sur laquelle on se trouve."
    phrase: "Commiter sur la mauvaise branche : toujours regarder avant."
  - affirmation: "`git branch` marque la branche active d'une étoile."
    reponse: vrai
    explication: "Les nouveaux commits y sont ajoutés."
    phrase: "Les commits y arrivent."
---

## Définition

La **branche active** (ou courante) est celle sur laquelle on **se trouve** : les nouveaux commits y sont ajoutés. `git branch` la repère d'une étoile `*`.

## Analogie

La page ouverte d'un cahier : c'est là qu'on écrit.

## En pratique

```bash
git branch
#   idee
# * main              <- branche active
git switch idee       # idee devient la branche active
```

## Pièges courants

- Commiter sur la mauvaise branche : toujours regarder avant.
- Croire qu'on perd les changements en changeant de branche : ils restent dans l'arbre s'ils ne gênent pas.

## À retenir

- Une seule, marquée d'une étoile.
- Les commits y arrivent.
