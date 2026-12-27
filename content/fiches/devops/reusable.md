---
mot: REUSABLE
titre: "Workflow réutilisable"
niveau: 3
voir_aussi: [ARGOCD, GITOPS, SCAN]
docs:
  - titre: "GitHub Docs – Workflow réutilisable"
    url: https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows
defis:
  - affirmation: "Un workflow réutilisable occupe un job."
    reponse: vrai
    explication: "Un workflow **réutilisable** est appelé par d'autres avec `workflow_call`."
    phrase: "Écrit une fois."
  - affirmation: "Un workflow réutilisable s'appelle comme une étape."
    reponse: faux
    explication: "Les secrets ne passent pas sans être transmis."
    phrase: "Il ne s'appelle pas comme une étape : il occupe un job entier."
---

## Définition

Un workflow **réutilisable** est appelé par d'autres avec `workflow_call`.

## Analogie

Une recette de base citée par plusieurs plats.

## En pratique

```yaml
jobs:
  build:
    uses: acme/ci/.github/workflows/build.yml@v1
```

## Pièges courants

- Il ne s'appelle pas comme une étape : il occupe un job entier.
- Les secrets ne passent pas sans être transmis.

## À retenir

- Écrit une fois.
- Appelé par `uses`.
