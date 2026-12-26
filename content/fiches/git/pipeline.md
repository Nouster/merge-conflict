---
mot: "PIPELINE"
titre: "Pipeline CI/CD"
niveau: 1
voir_aussi: ["STAGE", "JOB"]
docs:
  - titre: "Documentation GitHub – Pipeline CI/CD"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Un pipeline se lance uniquement à la main."
    reponse: faux
    explication: "Un push le déclenche souvent."
    phrase: "Ignorer un pipeline rouge."
  - affirmation: "GitLab le décrit dans `.gitlab-ci.yml`."
    reponse: vrai
    explication: "Un pipeline vérifie chaque changement."
    phrase: "Un pipeline vérifie chaque changement."
---

## Définition

Un **pipeline** est un **enchaînement automatique** d'étapes lancé après un changement.

## Analogie

Une chaîne de montage avec contrôles.

## En pratique

```bash
glab ci status
echo "stages: [build, test]"
```

## Pièges courants

- Ignorer un pipeline rouge.
- Faire des étapes si lentes que personne n'attend.

## À retenir

- Un pipeline vérifie chaque changement.
- Il est décrit dans le dépôt.
