---
mot: STAGE
titre: "Stage"
niveau: 1
voir_aussi: [BADGE, COMMIT, GITLAB]
docs:
  - titre: "GitLab Docs – Stage"
    url: https://docs.gitlab.com/ci/yaml/#stages
defis:
  - affirmation: "Les jobs d'un même stage tournent en parallèle."
    reponse: vrai
    explication: "Les stages s'enchaînent dans l'ordre."
    phrase: "Étape de la pipeline."
  - affirmation: "Les jobs d'un même stage se suivent un par un."
    reponse: faux
    explication: "Un stage trop long retarde tout le reste."
    phrase: "Les jobs d'un même stage tournent en parallèle, pas l'un après l'autre."
---

## Définition

Un **stage** groupe des jobs d'une même grande étape. Les stages s'enchaînent dans l'ordre.

## Analogie

Les postes successifs d'une chaîne.

## En pratique

```yaml
stages: [build, test, deploy]
unit:
  stage: test
  script: npm test
```

## Pièges courants

- Les jobs d'un même stage tournent en parallèle, pas l'un après l'autre.
- Un stage trop long retarde tout le reste.

## À retenir

- Étape de la pipeline.
- Dans l'ordre déclaré.
