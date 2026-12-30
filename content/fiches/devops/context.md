---
mot: CONTEXT
titre: "Contexte"
niveau: 1
voir_aussi: [COMMENT, LINUX, SCHEDULE]
docs:
  - titre: "GitHub Docs – Contexte"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/contexts
defis:
  - affirmation: "Un contexte se lit dans une expression `${{ }}`."
    reponse: vrai
    explication: "On le lit dans des expressions."
    phrase: "Des informations sur le run."
  - affirmation: "Injecter un titre de PR dans `run` est sans danger."
    reponse: faux
    explication: "Tous les contextes ne sont pas disponibles partout."
    phrase: "Injecter un contexte contrôlé par un inconnu dans `run` permet d'exécuter des commandes."
---

## Définition

Dans GitHub Actions, un **contexte** est un objet qui décrit le run : dépôt, variables, secrets. Avec `docker build`, c'est le **dossier transmis au moteur** : `COPY` y puise, `.dockerignore` en exclut.

## Analogie

La fiche de mission remise à l'intervenant.

## En pratique

```yaml
- run: echo "$REF"
  env:
    REF: ${{ github.ref }}   # contexte github
```

## Pièges courants

- Injecter un contexte contrôlé par un inconnu dans `run` permet d'exécuter des commandes.
- Tous les contextes ne sont pas disponibles partout.

## À retenir

- Des informations sur le run.
- Lu avec une expression.
